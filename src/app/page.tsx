import type { Metadata } from "next";
import { EnquirySection } from "@/components/contact/enquiry-section";
import { AboutSection } from "@/components/home/about-section";
import { CurrentWorkSection } from "@/components/home/current-work-section";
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
  title: "MEP Contractors in Noida & Delhi NCR",
  description:
    "MEP services, HVAC, electrical, plumbing, fire fighting and painting execution with around 10 years of experience. Working in Noida, Delhi NCR and pan-India.",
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
      <EnquirySection />
    </>
  );
}
