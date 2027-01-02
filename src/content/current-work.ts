import type { ServiceAreaSlug } from "./locations";

export type CurrentSite = {
  readonly name: string;
  readonly location: string;
  /** Service area page that lists this site. */
  readonly area?: ServiceAreaSlug;
  /** What is being executed there. Leave out until the scope is confirmed for publication. */
  readonly scope?: string;
};

/** Ongoing projects, stated by the business owner. */
export const DELHI_METRO_STATIONS = 21;

/** Stated by the business owner. Publish only what a work order supports, and remove a site once it is finished. */
export const currentSites: readonly CurrentSite[] = [
  { name: "Delhi Metro", location: "Delhi NCR", area: "delhi", scope: `Projects at ${DELHI_METRO_STATIONS} stations` },
  { name: "Noida Metro Rail Corporation (NMRC)", location: "Noida, Uttar Pradesh", area: "noida", scope: "Fire fighting installation, hydrant pipeline and fabrication works" },
  { name: "Vasant Kunj", location: "New Delhi", area: "delhi" },
  { name: "Chhattisgarh", location: "Central India" },
];
