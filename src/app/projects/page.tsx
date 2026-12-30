import type { Metadata } from "next";
import projectsImage from "@/assets/images/pages/projects.jpg";
import { PartnershipSection } from "@/components/home/partnership-section";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { SampleNotice } from "@/components/projects/sample-notice";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "MEP & Painting Work Gallery",
  description:
    "The types of MEP, HVAC, electrical, plumbing, painting and interior finishing work we take on across Delhi NCR.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        title="The work, by trade"
        intro="Browse the kinds of MEP, painting and finishing work we take on, then tell us what your project needs."
        image={projectsImage}
        trail={[{ label: "Projects", href: "/projects" }]}
      >
        <ButtonLink href="/contact#enquiry">Discuss Your Project</ButtonLink>
      </PageHero>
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
