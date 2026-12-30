"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { enquiryTopics, isEnquiryTopicId } from "@/content/partnerships";
import { isRequirementType, type RequirementType } from "@/lib/enquiry/schema";

export type Prefill = {
  readonly requirement: RequirementType;
  readonly opening?: string;
};

export function readPrefill(params: Pick<URLSearchParams, "get">): Prefill | null {
  const topic = params.get("topic");
  if (topic && isEnquiryTopicId(topic)) return enquiryTopics[topic];
  const requirement = params.get("requirement");
  return requirement && isRequirementType(requirement) ? { requirement } : null;
}

/** Kept apart from the form so that only this empty component waits for the URL, not the fields. */
export function UrlPrefill({ onPrefill }: { readonly onPrefill: (prefill: Prefill) => void }) {
  const params = useSearchParams();
  useEffect(() => {
    const prefill = readPrefill(params);
    if (prefill) onPrefill(prefill);
  }, [onPrefill, params]);
  return null;
}
