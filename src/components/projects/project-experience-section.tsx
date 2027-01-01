import Link from "next/link";
import { projectExperience, workExperience } from "@/content/project-experience";

export function ProjectExperienceSection() {
  return (
    <section aria-labelledby="experience-heading" className="section-space bg-mist">
      <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2 id="experience-heading" className="display text-title">
            Project experience
          </h2>
          <p className="mt-5 max-w-[46ch] text-lead text-slate">
            Our work covers infrastructure, commercial and residential projects, from
            installation to testing and handover.
          </p>
        </div>
        <ul className="border-t-2 border-navy">
          {projectExperience.map(({ name, scope, isCurrent }) => (
            <li key={name} className="border-b border-line py-6">
              <h3 className="subhead text-heading">{name}</h3>
              <p className="mt-1.5 text-slate">{scope}</p>
              {isCurrent && <p className="mt-1.5 font-semibold">Work in progress</p>}
            </li>
          ))}
        </ul>
        <div className="lg:col-span-2">
          <h3 className="subhead text-heading">What our teams have worked on</h3>
          <ul className="mt-6 grid gap-x-12 border-b border-line sm:grid-cols-2 lg:grid-cols-3">
            {workExperience.map((work) => (
              <li key={work} className="border-t border-line py-4">
                {work}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-slate">
            This is our past experience. For what we offer today, see{" "}
            <Link href="/services" className="font-semibold text-blue-ink underline underline-offset-4">
              our fire protection services
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
