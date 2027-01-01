import type { Metadata } from "next";
import projectsImage from "@/assets/images/pages/projects.jpg";
import { PartnershipSection } from "@/components/home/partnership-section";
import { ProjectExperienceSection } from "@/components/projects/project-experience-section";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { SampleNotice } from "@/components/projects/sample-notice";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Fire Fighting Project Experience",
  description:
    "Our project experience in fire fighting, plumbing and MEP works, and the fire protection systems we install across Delhi NCR and pan-India.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        title="The work, by system"
        intro="See where we have worked and the kinds of fire protection work we take on, then tell us what your project needs."
        image={projectsImage}
        trail={[{ label: "Projects", href: "/projects" }]}
      >
        <ButtonLink href="/contact#enquiry">Discuss Your Project</ButtonLink>
      </PageHero>
      <ProjectExperienceSection />
      <section aria-labelledby="gallery-heading" className="section-space bg-white">
        <div className="wrap">
          <div className="mb-10 grid items-end gap-x-12 gap-y-5 lg:grid-cols-2">
            <h2 id="gallery-heading" className="display text-title">
              Work gallery
            </h2>
            <SampleNotice />
          </div>
          <ProjectGallery projects={projects} />
        </div>
      </section>
      <PartnershipSection />
    </>
  );
}
