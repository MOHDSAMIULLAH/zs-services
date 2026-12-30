export type CurrentSite = {
  readonly name: string;
  readonly location: string;
  /** What is being executed there. Leave out until the scope is confirmed for publication. */
  readonly scope?: string;
};

/** Stated by the business owner. Publish only what a work order supports, and remove a site once it is finished. */
export const currentSites: readonly CurrentSite[] = [
  { name: "Noida Metro Rail Corporation (NMRC)", location: "Noida, Uttar Pradesh", scope: "MEP services" },
  { name: "Vasant Kunj", location: "New Delhi" },
  { name: "Chhattisgarh", location: "Central India" },
];
