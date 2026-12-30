import type { RequirementType } from "@/lib/enquiry/schema";

export type EnquiryTopic = {
  readonly requirement: RequirementType;
  /** Opening line placed in the details field. The visitor can edit or delete it. */
  readonly opening: string;
};

/** Topics that a link can pre-fill, as in /contact?topic=subcontracting */
export const enquiryTopics = {
  subcontracting: { requirement: "MEP Works", opening: "We would like to discuss MEP subcontracting for: " },
  painting: { requirement: "Commercial Painting", opening: "We have a painting contract to discuss: " },
  manpower: { requirement: "Manpower Supply", opening: "We need project-based manpower. Trades, numbers and dates: " },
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
  { topic: "subcontracting", title: "MEP Subcontracting", detail: "Single trades or complete MEP packages for main contractors and builders." },
  { topic: "painting", title: "Painting Contracts", detail: "Commercial, industrial, residential and exterior painting packages." },
  { topic: "manpower", title: "Project-Based Manpower", detail: "Trade teams deployed to your programme and site." },
  { topic: "partnership", title: "Vendor & Execution Partnerships", detail: "Vendor registration, rate discussions and ongoing execution support." },
];
