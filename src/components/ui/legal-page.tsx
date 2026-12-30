import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import { JsonLdScript } from "./json-ld";

type LegalPageProps = {
  readonly title: string;
  readonly path: string;
  readonly children: ReactNode;
};

export function LegalPage({ title, path, children }: LegalPageProps) {
  return (
    <>
      <JsonLdScript data={breadcrumbJsonLd([{ label: "Home", href: "/" }, { label: title, href: path }])} />
      <div className="on-dark blueprint-grid bg-navy text-white">
        <div className="wrap pt-36 pb-14">
          <h1 className="display text-title">{title}</h1>
          <p className="mt-4 text-haze">Last reviewed: {siteConfig.legalReviewedOn}</p>
        </div>
      </div>
      <div className="wrap section-space">
        <div className="max-w-[68ch] space-y-9 text-lead text-slate [&_a]:text-blue-ink [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-3 [&_h2]:text-heading [&_h2]:font-bold [&_h2]:text-navy [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-6">
          {children}
        </div>
      </div>
    </>
  );
}
