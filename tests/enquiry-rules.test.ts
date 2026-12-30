import { describe, expect, it } from "vitest";
import {
  contentMatchesExtension,
  findAttachmentError,
  MAX_ATTACHMENTS_TOTAL_BYTES,
} from "@/lib/enquiry/attachments";
import { buildEmailSubject, buildWhatsappMessage } from "@/lib/enquiry/message";
import { enquirySchema } from "@/lib/enquiry/schema";
import { validEnquiry } from "./fixtures";

describe("enquirySchema", () => {
  it("accepts a complete enquiry with no company", () => {
    expect(enquirySchema.parse(validEnquiry)).toEqual(validEnquiry);
  });

  it.each([
    ["fullName", " "],
    ["mobile", "98765"],
    ["mobile", "call me maybe"],
    ["mobile", "1234567890123456"],
    ["email", "person@"],
    ["designation", ""],
    ["projectLocation", ""],
    ["requirement", ""],
    ["requirement", "Roofing"],
    ["details", "short"],
  ])("rejects %s = %j with one message for that field", (field, value) => {
    const result = enquirySchema.safeParse({ ...validEnquiry, [field]: value });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toEqual([field]);
    expect(result.error?.issues[0].message).toMatch(/\.$/);
  });
});

describe("attachments", () => {
  const file = (name: string, size = 10) => ({ name, size });

  it("accepts no files, and supported files in any letter case", () => {
    expect(findAttachmentError([])).toBeNull();
    expect(findAttachmentError([file("BOQ.XLSX"), file("plan.dwg")])).toBeNull();
  });

  it("rejects unsupported, empty, too many and too large files", () => {
    expect(findAttachmentError([file("setup.exe")])).toContain("setup.exe");
    expect(findAttachmentError([file("constructor")])).toContain("not a supported");
    expect(findAttachmentError([file("a.pdf", 0)])).toContain("empty");
    expect(findAttachmentError(Array.from({ length: 4 }, () => file("a.pdf")))).toContain("up to 3");
    expect(findAttachmentError([file("a.pdf", MAX_ATTACHMENTS_TOTAL_BYTES + 1)])).toContain("4 MB");
  });

  it("compares contents with the extension", () => {
    const text = (value: string) => new TextEncoder().encode(value);
    expect(contentMatchesExtension("a.pdf", text("%PDF-1.7"))).toBe(true);
    expect(contentMatchesExtension("a.pdf", text("MZ program"))).toBe(false);
    expect(contentMatchesExtension("a.dxf", text("0\nSECTION"))).toBe(true);
    expect(contentMatchesExtension("a.dxf", text("MZ program"))).toBe(false);
  });
});

describe("messages", () => {
  it("keeps line breaks out of the email subject", () => {
    const subject = buildEmailSubject({ ...validEnquiry, projectLocation: "Noida\r\nBcc: x@example.com" });
    expect(subject).not.toMatch(/[\r\n]/);
  });

  it("omits an empty company and caps long details for WhatsApp", () => {
    const message = buildWhatsappMessage({ ...validEnquiry, details: "x".repeat(4000) });
    expect(message).not.toContain("Company:");
    expect(message.length).toBeLessThan(1600);
  });
});
