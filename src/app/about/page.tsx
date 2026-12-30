import type { Metadata } from "next";
import aboutImage from "@/assets/images/pages/about.jpg";
import { AboutSection } from "@/components/home/about-section";
import { CurrentWorkSection } from "@/components/home/current-work-section";
import { PartnershipSection } from "@/components/home/partnership-section";
import { ProcessSection } from "@/components/home/process-section";
import { WhySection } from "@/components/home/why-section";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About Our MEP Execution Services in Delhi NCR",
  description:
    "How we plan, staff and execute MEP and painting work across Delhi NCR and pan-India: around 10 years of experience, skilled manpower and dependable coordination.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="An execution team for your next project"
        intro="We plan, staff and execute MEP and painting work for builders, developers, consultants and main contractors across Delhi NCR and pan-India."
        image={aboutImage}
        trail={[{ label: "About Us", href: "/about" }]}
      >
        <ButtonLink href="/contact#enquiry">Discuss Your Project</ButtonLink>
        <ButtonLink href="/services" variant="outline-light">
          Explore Our Services
        </ButtonLink>
      </PageHero>
      <AboutSection />
      <CurrentWorkSection />
      <WhySection />
      <ProcessSection />
      <PartnershipSection />
    </>
  );
}
