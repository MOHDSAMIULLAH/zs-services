import { requirementTemplates } from "@/content/enquiry-templates";
import { enquiryTopics, isEnquiryTopicId, type EnquiryTopic } from "@/content/partnerships";
import { isRequirementType } from "./schema";

/** Reads the topic or requirement that a link asked for. Unknown values are ignored. */
export function readPrefill(params: Pick<URLSearchParams, "get">): EnquiryTopic | null {
  const topic = params.get("topic");
  if (topic && isEnquiryTopicId(topic)) return enquiryTopics[topic];
  const requirement = params.get("requirement");
  if (!requirement || !isRequirementType(requirement)) return null;
  return { requirement, opening: requirementTemplates[requirement] ?? "" };
}

const knownOpenings: ReadonlySet<string> = new Set(
  ["", ...Object.values(enquiryTopics).map(({ opening }) => opening), ...Object.values(requirementTemplates)].map((text) => text.trim()),
);

/** True while the details field is empty or still holds only text that we put there. */
export function isPrefilledText(details: string): boolean {
  return knownOpenings.has(details.replaceAll("\r\n", "\n").trim());
}
