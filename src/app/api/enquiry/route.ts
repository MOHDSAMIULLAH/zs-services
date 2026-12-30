import {
  contentMatchesExtension,
  findAttachmentError,
  MAX_ATTACHMENTS_TOTAL_BYTES,
} from "@/lib/enquiry/attachments";
import {
  DeliveryError,
  readEmailSettings,
  sendEnquiryEmail,
  type EnquiryAttachment,
} from "@/lib/enquiry/delivery";
import { isRateLimited } from "@/lib/enquiry/rate-limit";
import {
  enquirySchema,
  type EnquiryErrorCode,
  type EnquiryField,
  type EnquiryResponse,
} from "@/lib/enquiry/schema";

const TEXT_FIELDS_ALLOWANCE_BYTES = 100 * 1024;
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

const STATUS_BY_CODE: Readonly<Record<EnquiryErrorCode, number>> = {
  invalid_request: 400,
  validation: 422,
  attachment: 422,
  rate_limited: 429,
  not_configured: 503,
  delivery_failed: 502,
};

function fail(
  code: EnquiryErrorCode,
  message: string,
  fieldErrors?: Partial<Record<EnquiryField, string>>,
): Response {
  const body: EnquiryResponse = { ok: false, code, message, fieldErrors };
  return Response.json(body, { status: STATUS_BY_CODE[code] });
}

/** Browsers always send Origin on a POST, so a mismatch means another site made the request. */
function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host || !URL.canParse(origin)) return false;
  return new URL(origin).host === host;
}

function hasAcceptableSize(request: Request): boolean {
  const length = Number(request.headers.get("content-length"));
  return length > 0 && length <= MAX_ATTACHMENTS_TOTAL_BYTES + TEXT_FIELDS_ALLOWANCE_BYTES;
}

function clientAddress(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
}

async function readAttachments(files: readonly File[]): Promise<EnquiryAttachment[] | null> {
  const attachments = await Promise.all(
    files.map(async (file) => ({
      filename: file.name,
      content: new Uint8Array(await file.arrayBuffer()),
    })),
  );
  const allGenuine = attachments.every(({ filename, content }) =>
    contentMatchesExtension(filename, content),
  );
  return allGenuine ? attachments : null;
}

export async function POST(request: Request): Promise<Response> {
  if (!isSameOrigin(request)) return fail("invalid_request", "This request was not accepted.");
  if (!hasAcceptableSize(request)) {
    return fail("attachment", "The enquiry is too large to send. Attach up to 4 MB in total.");
  }
  if (isRateLimited(clientAddress(request))) {
    return fail("rate_limited", "Too many enquiries were sent from this connection. Try again in 10 minutes.");
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail("invalid_request", "The enquiry could not be read. Reload the page and try again.");
  }

  const enquiryId = form.get("enquiryId");
  // "website" is a hidden field that people never see. Only automated scripts fill it in.
  if (form.get("website") || typeof enquiryId !== "string" || !UUID_PATTERN.test(enquiryId)) {
    return fail("invalid_request", "This request was not accepted.");
  }

  const parsed = enquirySchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) {
    const fieldErrors: Partial<Record<EnquiryField, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as EnquiryField;
      fieldErrors[field] ??= issue.message;
    }
    return fail("validation", "Check the highlighted fields and send the enquiry again.", fieldErrors);
  }

  const files = form.getAll("attachments").filter((entry): entry is File => entry instanceof File);
  const attachmentError = findAttachmentError(files);
  if (attachmentError) return fail("attachment", attachmentError);
  const attachments = await readAttachments(files);
  if (!attachments) {
    return fail("attachment", "One of the files does not match its file type. Export it again and attach the new copy.");
  }

  const settings = readEmailSettings();
  if (!settings) {
    return fail("not_configured", "The website could not send your enquiry.");
  }

  try {
    await sendEnquiryEmail(parsed.data, enquiryId, attachments, settings);
  } catch (error) {
    if (!(error instanceof DeliveryError)) throw error;
    // Only the reference is logged. The enquiry itself holds personal data.
    console.error(`Enquiry ${enquiryId} was not delivered: ${error.message}`);
    return fail("delivery_failed", "The enquiry could not be delivered. Your details are still in the form.");
  }

  const body: EnquiryResponse = { ok: true };
  return Response.json(body);
}
