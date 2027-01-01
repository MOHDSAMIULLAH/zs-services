import type { RequirementType } from "@/lib/enquiry/schema";
import { requirementTemplates } from "./enquiry-templates";

export type EnquiryTopic = {
  readonly requirement: RequirementType;
  /** Opening text placed in the details field. The visitor can edit or delete it. */
  readonly opening: string;
};

/** Topics that a link can pre-fill, as in /contact?topic=subcontracting */
export const enquiryTopics = {
  subcontracting: { requirement: "Fire Fighting", opening: "We would like to discuss fire protection subcontracting for: " },
  fire: { requirement: "Fire Fighting", opening: "We have a fire protection package to discuss: " },
  maintenance: {
    requirement: "Annual Maintenance Contract",
    opening: requirementTemplates["Annual Maintenance Contract"] ?? "",
  },
  partnership: { requirement: "Other", opening: "We would like to register or partner as a vendor. Our requirement: " },
} as const satisfies Record<string, EnquiryTopic>;

export type EnquiryTopicId = keyof typeof enquiryTopics;

export function isEnquiryTopicId(value: string): value is EnquiryTopicId {
  return Object.hasOwn(enquiryTopics, value);
}

export const partnershipCategories: ReadonlyArray<{
  readonly topic: EnquiryTopicId;
  readonly title: string;
  readonly detail: string;
}> = [
  { topic: "subcontracting", title: "Fire Protection Subcontracting", detail: "A single system or the full fire package, for main contractors and builders." },
  { topic: "fire", title: "New Building Packages", detail: "Hydrant, sprinkler, fire alarm and gas suppression works." },
  { topic: "maintenance", title: "Maintenance Contracts", detail: "For building owners, facility teams and housing societies." },
  { topic: "partnership", title: "Vendor & Execution Partnerships", detail: "Vendor registration, rate discussions and ongoing execution support." },
];
