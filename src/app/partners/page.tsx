import type { Metadata } from "next";
import partnersImage from "@/assets/images/pages/projects.jpg";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { partnerEnquiryChecklist, partnerTypes } from "@/content/partnerships";
import { enquiryPathForTopic } from "@/lib/enquiry/links";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Vendors & Subcontractors",
  description:
    "Main contractors, material vendors and trade subcontractors can get in touch about MEP, fire fighting and HVAC work in Delhi NCR and pan-India.",
  path: "/partners",
});

export default function PartnersPage() {
  const enquiryPath = enquiryPathForTopic("partnership");
  return (
    <>
      <PageHero
        title="Work with us"
        intro="For main contractors, material vendors and trade subcontractors."
        image={partnersImage}
        trail={[{ label: "Vendors and Subcontractors", href: "/partners" }]}
      >
        <ButtonLink href={enquiryPath}>Send your details</ButtonLink>
      </PageHero>

      <section aria-labelledby="who-heading" className="section-space bg-white">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <h2 id="who-heading" className="display text-title">
            Who we work with
          </h2>
          <dl className="border-t border-navy">
            {partnerTypes.map(({ name, detail }) => (
              <div key={name} className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[15rem_1fr]">
                <dt className="subhead text-lg leading-snug">{name}</dt>
                <dd className="text-slate">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="send-heading" className="on-green bg-green text-navy">
        <div className="wrap grid gap-x-16 gap-y-8 py-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-20">
          <h2 id="send-heading" className="display text-title">
            What to send
          </h2>
          <div>
            <ul className="border-t-2 border-navy text-lead font-medium">
              {partnerEnquiryChecklist.map((item) => (
                <li key={item} className="border-b-2 border-navy py-3.5">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-[56ch]">
              Do not send bank or payment details. Sending your details does not register you or promise any work.
            </p>
            <ButtonLink href={enquiryPath} variant="navy" className="mt-6">
              Send your details
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
