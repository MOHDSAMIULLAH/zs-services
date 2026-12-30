"use client";

import Image from "next/image";
import { startTransition, useState, ViewTransition } from "react";
import { PROJECT_CATEGORIES, type Project, type ProjectCategory } from "@/content/projects";
import { cn } from "@/lib/cn";

type Filter = ProjectCategory | "All";

function ProjectCard({ project, isLead }: { readonly project: Project; readonly isLead: boolean }) {
  const { title, category, image, imageAlt, location, scope, isSample } = project;
  return (
    <figure className={cn("group relative size-full overflow-hidden bg-navy", isLead ? "min-h-80 lg:min-h-full" : "aspect-4/5 sm:aspect-3/2")}>
      <Image
        src={image}
        alt={imageAlt}
        fill
        sizes={isLead ? "(min-width: 64rem) 60vw, 92vw" : "(min-width: 64rem) 30vw, 46vw"}
        className="photo-zoom object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-navy/95 via-navy/25 to-transparent" />
      {isSample && (
        <span className="absolute top-0 left-0 bg-white px-3 py-1.5 text-sm font-semibold text-navy">
          Sample image
        </span>
      )}
      <figcaption className="absolute inset-x-0 bottom-0 p-3.5 text-white sm:p-5">
        <span className={cn("subhead block leading-tight", isLead ? "text-heading" : "text-lg")}>{title}</span>
        <span className="mt-1 block text-haze">{location ? `${category}, ${location}` : category}</span>
        {scope && <span className="mt-1 block text-haze">{scope}</span>}
      </figcaption>
    </figure>
  );
}

export function ProjectGallery({ projects }: { readonly projects: readonly Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const usedCategories = new Set(projects.map(({ category }) => category));
  const filters: readonly Filter[] = ["All", ...PROJECT_CATEGORIES.filter((name) => usedCategories.has(name))];
  const visible = filter === "All" ? projects : projects.filter(({ category }) => category === filter);

  return (
    <div>
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => startTransition(() => setFilter(name))}
            className="min-h-11 border border-slate/50 px-4 py-2 font-medium transition-colors duration-200 hover:border-navy aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white"
          >
            {name}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {visible.length === 1 ? "1 image shown" : `${visible.length} images shown`}
      </p>
      <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-3">
        {visible.map((project, index) => {
          const isLead = index === 0;
          return (
            <ViewTransition key={project.id}>
              <li className={cn(isLead && "col-span-2 lg:row-span-2")}>
                <ProjectCard project={project} isLead={isLead} />
              </li>
            </ViewTransition>
          );
        })}
      </ul>
    </div>
  );
}
