"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import type { EnquiryTopic } from "@/content/partnerships";
import { readPrefill } from "@/lib/enquiry/prefill";

/** Kept apart from the form so that only this empty component waits for the URL, not the fields. */
export function UrlPrefill({ onPrefill }: { readonly onPrefill: (prefill: EnquiryTopic) => void }) {
  const params = useSearchParams();
  useEffect(() => {
    const prefill = readPrefill(params);
    if (prefill) onPrefill(prefill);
  }, [onPrefill, params]);
  return null;
}
