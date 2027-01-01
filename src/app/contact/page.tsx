import type { Metadata } from "next";
import contactImage from "@/assets/images/pages/contact.jpg";
import { EnquirySection } from "@/components/contact/enquiry-section";
import { PageHero } from "@/components/ui/page-hero";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact Our Fire Protection Team",
  description:
    "Send a project enquiry, RFQ, BOQ or vendor registration request for fire protection works, extinguisher refilling or AMC in Noida, Delhi NCR and pan-India.",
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
      />
      <EnquirySection />
    </>
  );
}
