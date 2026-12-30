import type { EnquiryTopicId } from "@/content/partnerships";
import type { RequirementType } from "./schema";

export const ENQUIRY_ANCHOR = "enquiry";

export function enquiryPathForTopic(topic: EnquiryTopicId): string {
  return `/contact?topic=${topic}#${ENQUIRY_ANCHOR}`;
}

export function enquiryPathForRequirement(requirement: RequirementType): string {
  return `/contact?requirement=${encodeURIComponent(requirement)}#${ENQUIRY_ANCHOR}`;
}
