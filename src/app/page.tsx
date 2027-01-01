import type { Metadata } from "next";
import { EnquirySection } from "@/components/contact/enquiry-section";
import { AboutSection } from "@/components/home/about-section";
import { CurrentWorkSection } from "@/components/home/current-work-section";
import { FaqSection } from "@/components/home/faq-section";
import { Hero } from "@/components/home/hero";
import { IndustriesSection } from "@/components/home/industries-section";
import { LocationsSection } from "@/components/home/locations-section";
import { PartnershipSection } from "@/components/home/partnership-section";
import { ProcessSection } from "@/components/home/process-section";
import { ProjectsSection } from "@/components/home/projects-section";
import { ServicesSection } from "@/components/home/services-section";
import { WhySection } from "@/components/home/why-section";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Fire Protection Contractors in Noida & Delhi",
  description:
    "Fire fighting, fire alarm and gas suppression works, extinguisher supply and refilling, and AMC. Around 10 years of experience in Delhi NCR and pan-India.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <CurrentWorkSection />
      <AboutSection />
      <ServicesSection />
      <WhySection />
      <ProjectsSection />
      <IndustriesSection />
      <ProcessSection />
      <LocationsSection />
      <PartnershipSection />
      <FaqSection />
      <EnquirySection />
    </>
  );
}
