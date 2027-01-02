import { serviceLocations } from "@/config/site";
import { DELHI_METRO_STATIONS } from "./current-work";

/** Confirmed counts, shown on the home page and in the company profile. */
export const figures = [
  { value: DELHI_METRO_STATIONS, label: "Delhi Metro stations, ongoing projects" },
  { value: serviceLocations.length, label: "Cities served in Delhi NCR" },
  { value: 3, label: "Core trades: MEP, fire fighting and HVAC" },
] as const;
