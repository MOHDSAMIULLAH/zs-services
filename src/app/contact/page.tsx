import type { Metadata } from "next";
import contactImage from "@/assets/images/pages/contact.jpg";
import { EnquirySection } from "@/components/contact/enquiry-section";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { enquiryPathForRequirement } from "@/lib/enquiry/links";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact Our MEP, Fire & HVAC Team",
  description:
    "Send a project enquiry, RFQ, BOQ or vendor registration request for MEP, fire fighting or HVAC works, refilling or AMC in Noida, Delhi NCR and pan-India.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Start with your drawings or BOQ"
        intro="Project enquiries, RFQs, refilling, maintenance contracts and vendor registration all start here."
        image={contactImage}
        trail={[{ label: "Contact", href: "/contact" }]}
      >
        <ButtonLink href={enquiryPathForRequirement("Site Visit")}>Request a site visit</ButtonLink>
      </PageHero>
      <EnquirySection />
    </>
  );
}
