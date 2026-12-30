import { ProjectGallery } from "@/components/projects/project-gallery";
import { SampleNotice } from "@/components/projects/sample-notice";
import { projects } from "@/content/projects";

export function ProjectsSection() {
  return (
    <section aria-labelledby="projects-heading" className="section-space bg-white">
      <div className="wrap">
        <div className="mb-10 grid items-end gap-x-12 gap-y-5 lg:grid-cols-2">
          <h2 id="projects-heading" className="display text-title">
            The work we take on
          </h2>
          <SampleNotice />
        </div>
        <ProjectGallery projects={projects} />
      </div>
    </section>
  );
}
