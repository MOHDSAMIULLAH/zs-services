import type { Enquiry } from "./schema";

function enquiryLines(enquiry: Enquiry): string[] {
  return [
    `Name: ${enquiry.fullName}`,
    ...(enquiry.company ? [`Company: ${enquiry.company}`] : []),
    `Designation: ${enquiry.designation}`,
    `Mobile: ${enquiry.mobile}`,
    `Email: ${enquiry.email}`,
    `Project location: ${enquiry.projectLocation}`,
    `Requirement: ${enquiry.requirement}`,
  ];
}

export function buildEmailSubject(enquiry: Enquiry): string {
  const subject = `Project enquiry: ${enquiry.requirement}, ${enquiry.projectLocation}`;
  // Line breaks in a subject could inject extra mail headers.
  return subject.replace(/[\r\n]+/g, " ");
}

export function buildEmailText(enquiry: Enquiry, enquiryId: string): string {
  return [
    ...enquiryLines(enquiry),
    "",
    "Project details:",
    enquiry.details,
    "",
    `Enquiry reference: ${enquiryId}`,
  ].join("\n");
}

/** Very long URLs are cut off by some phones, so the free text is capped for WhatsApp. */
const WHATSAPP_DETAILS_LIMIT = 1200;

export function buildWhatsappMessage(enquiry: Enquiry): string {
  const details =
    enquiry.details.length > WHATSAPP_DETAILS_LIMIT
      ? `${enquiry.details.slice(0, WHATSAPP_DETAILS_LIMIT)}...`
      : enquiry.details;
  return ["*Project enquiry*", ...enquiryLines(enquiry), "", details].join("\n");
}
