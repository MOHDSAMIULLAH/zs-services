import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { partnershipCategories } from "@/content/partnerships";
import { enquiryPathForTopic } from "@/lib/enquiry/links";

export function PartnershipSection() {
  return (
    <section aria-labelledby="partnership-heading" className="on-green section-space bg-green text-navy">
      <div className="wrap">
        <h2 id="partnership-heading" className="display max-w-[14ch] text-display">
          Let&rsquo;s build a stronger partnership.
        </h2>
        <div className="mt-10 grid gap-x-16 gap-y-12 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <p className="max-w-[46ch] text-lead font-medium">
              We are open to collaborating with builders, developers, architects, MEP consultants, PMC companies,
              and main contractors for upcoming projects and execution requirements.
            </p>
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:max-w-sm">
              <ButtonLink href="/contact#enquiry" variant="navy">
                Submit Project Enquiry
              </ButtonLink>
              <ButtonLink href={enquiryPathForTopic("subcontracting")} variant="outline-navy">
                Discuss Subcontracting
              </ButtonLink>
              <ButtonLink href={enquiryPathForTopic("partnership")} variant="outline-navy">
                Become a Business Partner
              </ButtonLink>
            </div>
          </div>
          <RevealGroup as="ul" className="border-t-2 border-navy">
            {partnershipCategories.map(({ topic, title, detail }) => (
              <RevealItem as="li" key={topic} className="border-b-2 border-navy">
                <Link href={enquiryPathForTopic(topic)} className="group flex items-center justify-between gap-6 py-5 lg:py-6">
                  <span>
                    <span className="subhead block text-heading">{title}</span>
                    <span className="mt-1 block font-medium">{detail}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-8 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
