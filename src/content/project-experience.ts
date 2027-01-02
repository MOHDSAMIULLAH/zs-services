import { currentSites } from "./current-work";
import type { ServiceAreaSlug } from "./locations";

export type ProjectExperience = {
  readonly name: string;
  readonly scope: string;
  /** Service area page that lists this project. */
  readonly area?: ServiceAreaSlug;
  readonly isCurrent: boolean;
};

/** Name a client only when a work order supports the scope and the client may be named publicly. */
const pastProjects: readonly ProjectExperience[] = [
  {
    name: "NBCC, Netaji Nagar",
    scope: "Fire fighting pipeline, fire hose cabinet (FHC) installation and painting works",
    area: "delhi",
    isCurrent: false,
  },
  { name: "GPOA Project", scope: "Fire protection system installation and execution", isCurrent: false },
  { name: "Commercial projects", scope: "Fire fighting and plumbing works", isCurrent: false },
  { name: "Residential projects", scope: "Plumbing, fire protection and MEP installation", isCurrent: false },
];

export const projectExperience: readonly ProjectExperience[] = [
  ...currentSites.flatMap(({ name, scope, area }) => (scope ? [{ name, scope, area, isCurrent: true }] : [])),
  ...pastProjects,
];

/** Kinds of work in the owner's company profile: MEP first, then fire, then HVAC, then supporting work. */
export const workExperience: readonly string[] = [
  "Plumbing and drainage systems",
  "Electrical installation works",
  "MS and GI pipe fabrication and erection",
  "Fire fighting systems, including hydrant and sprinkler systems",
  "Fire alarm systems",
  "HVAC and ventilation systems",
  "BOQ preparation and quantity estimation",
  "Material supply and installation",
  "Testing, commissioning and maintenance",
];

export type LocalWork = { readonly name: string; readonly scope?: string; readonly isCurrent: boolean };

/** Current sites and past projects in one service area, current ones first. */
export function localWorkIn(area: ServiceAreaSlug): readonly LocalWork[] {
  const current = currentSites.filter((site) => site.area === area).map(({ name, scope }) => ({ name, scope, isCurrent: true }));
  return [...current, ...pastProjects.filter((project) => project.area === area)];
}
