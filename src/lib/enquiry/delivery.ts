import "server-only";
import { isConfigured } from "@/config/placeholders";
import { enquiryRecipientEmail } from "@/config/site";
import { buildEmailSubject, buildEmailText } from "./message";
import type { Enquiry } from "./schema";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const REQUEST_TIMEOUT_MS = 10_000;
const MAX_ATTEMPTS = 3;
const FIRST_RETRY_DELAY_MS = 400;

export type EmailSettings = {
  readonly apiKey: string;
  readonly from: string;
  readonly to: string;
};

export type EnquiryAttachment = {
  readonly filename: string;
  readonly content: Uint8Array;
};

/** Returns null while any credential is missing, which switches the form to its WhatsApp fallback. */
export function readEmailSettings(env: NodeJS.ProcessEnv = process.env): EmailSettings | null {
  const apiKey = env.RESEND_API_KEY?.trim();
  const from = env.ENQUIRY_FROM_EMAIL?.trim();
  const to = env.ENQUIRY_RECIPIENT_EMAIL?.trim() || enquiryRecipientEmail;
  if (!apiKey || !from || !isConfigured(to)) return null;
  return { apiKey, from, to };
}

export class DeliveryError extends Error {
  readonly status: number | null;

  constructor(message: string, status: number | null, options?: ErrorOptions) {
    super(message, options);
    this.name = "DeliveryError";
    this.status = status;
  }
}

function isRetryable(error: DeliveryError): boolean {
  return error.status === null || error.status === 429 || error.status >= 500;
}

async function postEmail(body: string, apiKey: string, idempotencyKey: string): Promise<void> {
  let response: Response;
  try {
    response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey,
      },
      body,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (cause) {
    throw new DeliveryError("The email service could not be reached.", null, { cause });
  }
  if (!response.ok) {
    throw new DeliveryError(`The email service answered ${response.status}.`, response.status);
  }
}

/** Retries are safe: the enquiry ID is the idempotency key, so one enquiry sends one email. */
export async function sendEnquiryEmail(
  enquiry: Enquiry,
  enquiryId: string,
  attachments: readonly EnquiryAttachment[],
  settings: EmailSettings,
): Promise<void> {
  const body = JSON.stringify({
    from: settings.from,
    to: [settings.to],
    reply_to: enquiry.email,
    subject: buildEmailSubject(enquiry),
    text: buildEmailText(enquiry, enquiryId),
    attachments: attachments.map(({ filename, content }) => ({
      filename,
      content: Buffer.from(content).toString("base64"),
    })),
  });

  for (let attempt = 1; ; attempt += 1) {
    try {
      await postEmail(body, settings.apiKey, enquiryId);
      return;
    } catch (error) {
      if (!(error instanceof DeliveryError) || !isRetryable(error) || attempt === MAX_ATTEMPTS) {
        throw error;
      }
      const delay = FIRST_RETRY_DELAY_MS * 2 ** (attempt - 1);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
}
