import type { Metadata } from "next";
import { EnquirySection } from "@/components/contact/enquiry-section";
import { AboutSection } from "@/components/home/about-section";
import { CurrentWorkSection } from "@/components/home/current-work-section";
import { ExperienceSection } from "@/components/home/experience-section";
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
  title: "MEP, Fire Fighting & HVAC Contractors in Delhi NCR",
  description:
    "MEP works, fire fighting and HVAC for commercial, residential and infrastructure projects. Around 10 years of experience in Delhi NCR and pan-India.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <ExperienceSection />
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
