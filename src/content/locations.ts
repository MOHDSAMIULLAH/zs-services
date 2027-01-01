import { localWorkIn, type LocalWork } from "./project-experience";

export type ServiceAreaSlug = "noida" | "delhi";

export type ServiceArea = {
  readonly slug: ServiceAreaSlug;
  /** Must match a name in serviceLocations. */
  readonly name: string;
  readonly intro: string;
  readonly detail: string;
  readonly localWork: readonly LocalWork[];
  readonly seo: { readonly title: string; readonly description: string };
};

/**
 * A city gets its own page only when confirmed local work supports it. Pages that differ
 * only in the city name help nobody, and search engines treat them as thin content.
 */
export const serviceAreas: readonly ServiceArea[] = [
  {
    slug: "noida",
    name: "Noida",
    intro: "Our teams are on site at Noida Metro Rail Corporation now, installing fire fighting systems, hydrant pipelines and fabricated pipework.",
    detail:
      "Metro work means tight access, other trades in the same space and a fixed programme. We bring the same planning to offices, factories and housing societies across the city.",
    localWork: localWorkIn("noida"),
    seo: {
      title: "Fire Protection Services in Noida",
      description: "Fire fighting, fire alarm and gas suppression works, extinguisher refilling with pickup, and fire safety AMC in Noida, from a team now working at NMRC.",
    },
  },
  {
    slug: "delhi",
    name: "Delhi",
    intro: "Our office is in Zakir Nagar, Okhla. We have projects at 21 Delhi Metro stations and a team in Vasant Kunj now, and have worked at NBCC Netaji Nagar.",
    detail:
      "Being based in the city makes site inspections, extinguisher pickup and maintenance visits simpler to arrange for offices, institutions and housing societies.",
    localWork: localWorkIn("delhi"),
    seo: {
      title: "Fire Protection Services in Delhi",
      description: "Delhi-based fire protection contractor in Okhla: fire fighting, fire alarm and gas suppression works, extinguisher refilling with pickup, and fire safety AMC.",
    },
  },
];

export function findServiceArea(slug: string): ServiceArea | undefined {
  return serviceAreas.find((area) => area.slug === slug);
}

export function serviceAreaPath(slug: ServiceAreaSlug): string {
  return `/locations/${slug}`;
}
