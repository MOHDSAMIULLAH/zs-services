import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/enquiry/route";
import type { EnquiryResponse } from "@/lib/enquiry/schema";
import { ENQUIRY_ID, validEnquiry } from "./fixtures";

const HOST = "www.example.com";
let clientNumber = 0;

type RequestOptions = {
  readonly fields?: Readonly<Record<string, string>>;
  readonly files?: readonly File[];
  readonly headers?: Readonly<Record<string, string>>;
};

async function post({ fields, files = [], headers }: RequestOptions = {}) {
  const form = new FormData();
  const values = { ...validEnquiry, enquiryId: ENQUIRY_ID, ...fields };
  for (const [name, value] of Object.entries(values)) form.set(name, value);
  for (const file of files) form.append("attachments", file);
  const encoded = new Response(form);
  const body = await encoded.arrayBuffer();
  clientNumber += 1;
  const response = await POST(
    new Request(`https://${HOST}/api/enquiry`, {
      method: "POST",
      body,
      headers: {
        "content-type": encoded.headers.get("content-type") ?? "",
        "content-length": String(body.byteLength),
        origin: `https://${HOST}`,
        host: HOST,
        "x-forwarded-for": `client-${clientNumber}`,
        ...headers,
      },
    }),
  );
  return { status: response.status, body: (await response.json()) as EnquiryResponse };
}

const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("RESEND_API_KEY", "test-key");
  vi.stubEnv("ENQUIRY_FROM_EMAIL", "site@example.com");
  vi.stubEnv("ENQUIRY_RECIPIENT_EMAIL", "inbox@example.com");
  vi.spyOn(console, "error").mockImplementation(() => undefined);
});

afterEach(() => {
  fetchMock.mockReset();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("POST /api/enquiry", () => {
  it("emails a valid enquiry with its attachment", async () => {
    fetchMock.mockResolvedValue(Response.json({ id: "1" }));
    const result = await post({ files: [new File(["%PDF-1.7"], "boq.pdf")] });
    expect(result).toEqual({ status: 200, body: { ok: true } });

    const init = fetchMock.mock.calls[0][1];
    expect(new Headers(init?.headers).get("Idempotency-Key")).toBe(ENQUIRY_ID);
    expect(JSON.parse(String(init?.body))).toMatchObject({
      to: ["inbox@example.com"],
      reply_to: validEnquiry.email,
      attachments: [{ filename: "boq.pdf", content: Buffer.from("%PDF-1.7").toString("base64") }],
    });
  });

  it("returns a message per invalid field and sends nothing", async () => {
    const { status, body } = await post({ fields: { email: "nope", mobile: "1" } });
    expect(status).toBe(422);
    expect(body).toMatchObject({ code: "validation", fieldErrors: { email: expect.any(String), mobile: expect.any(String) } });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects a program renamed to PDF", async () => {
    const { body } = await post({ files: [new File(["MZ"], "boq.pdf")] });
    expect(body).toMatchObject({ code: "attachment" });
  });

  it.each([
    ["another origin", { headers: { origin: "https://evil.example" } }],
    ["a filled hidden field", { fields: { website: "spam" } }],
    ["a malformed enquiry ID", { fields: { enquiryId: "1" } }],
  ])("rejects %s", async (_name, options) => {
    expect((await post(options)).status).toBe(400);
  });

  it("rejects an oversized body before reading it", async () => {
    const { body } = await post({ headers: { "content-length": "9000000" } });
    expect(body).toMatchObject({ code: "attachment" });
  });

  it("reports missing credentials so the form can offer WhatsApp", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const { status, body } = await post();
    expect(status).toBe(503);
    expect(body).toMatchObject({ code: "not_configured" });
  });

  it("retries a temporary failure, then succeeds", async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 503 }));
    fetchMock.mockResolvedValueOnce(Response.json({ id: "1" }));
    expect((await post()).status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("does not retry a rejected request, and logs no personal data", async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 403 }));
    expect((await post()).body).toMatchObject({ code: "delivery_failed" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const logged = vi.mocked(console.error).mock.calls.flat().join(" ");
    expect(logged).toContain(ENQUIRY_ID);
    expect(logged).not.toContain(validEnquiry.email);
  });

  it("limits one client to five enquiries in ten minutes", async () => {
    fetchMock.mockImplementation(async () => Response.json({ id: "1" }));
    const headers = { "x-forwarded-for": "busy-client" };
    for (let i = 0; i < 5; i += 1) expect((await post({ headers })).status).toBe(200);
    expect((await post({ headers })).status).toBe(429);
  });
});
