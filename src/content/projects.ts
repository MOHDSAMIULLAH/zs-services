import type { StaticImageData } from "next/image";
import hoseRack from "@/assets/images/projects/sample-hose-rack.jpg";
import hvacOutdoorUnits from "@/assets/images/projects/sample-hvac-outdoor-units.jpg";
import mepPlantPiping from "@/assets/images/projects/sample-mep-plant-piping.jpg";
import metroHoseReel from "@/assets/images/projects/sample-metro-hose-reel.jpg";
import callPoint from "@/assets/images/projects/sample-manual-call-point.jpg";
import plumbingPlantRoom from "@/assets/images/projects/sample-plumbing-plant-room.jpg";
import sprinklerPipework from "@/assets/images/projects/sample-sprinkler-pipework.jpg";
import yardHydrant from "@/assets/images/projects/sample-yard-hydrant.jpg";
import gasCylinders from "@/assets/images/services/fire-suppression.jpg";

export const PROJECT_CATEGORIES = [
  "MEP Works",
  "Hydrants & Hose Reels",
  "Sprinkler Systems",
  "Fire Detection & Alarm",
  "Gas Suppression",
  "HVAC Works",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export type Project = {
  readonly id: string;
  readonly title: string;
  readonly category: ProjectCategory;
  readonly image: StaticImageData;
  readonly imageAlt: string;
  /** Add these only for real projects, once the client has approved publication. */
  readonly location?: string;
  readonly scope?: string;
  /** True for stock photographs. The gallery labels them clearly as samples. */
  readonly isSample: boolean;
};

/**
 * Everything below is a stock photograph, not completed work. To add a real project,
 * copy an entry, import its photograph and set isSample to false. See the README.
 */
export const projects: readonly Project[] = [
  {
    id: "sample-plumbing-plant-room",
    title: "Plant room pipework",
    category: "MEP Works",
    image: plumbingPlantRoom,
    imageAlt: "Pipes, valves, pumps and gauges in a plant room with yellow walls",
    isSample: true,
  },
  {
    id: "sample-mep-plant-piping",
    title: "Process plant piping",
    category: "MEP Works",
    image: mepPlantPiping,
    imageAlt: "Polished steel pipes, valves and pumps on a plant floor",
    isSample: true,
  },
  {
    id: "sample-sprinkler-pipework",
    title: "Overhead sprinkler pipework",
    category: "Sprinkler Systems",
    image: sprinklerPipework,
    imageAlt: "Red sprinkler pipes hung in rows below a high industrial roof",
    isSample: true,
  },
  {
    id: "sample-metro-hose-reel",
    title: "Hose reel in a metro station",
    category: "Hydrants & Hose Reels",
    image: metroHoseReel,
    imageAlt: "Red fire hose reel cabinet standing on a metro station platform",
    isSample: true,
  },
  {
    id: "sample-yard-hydrant",
    title: "Yard hydrant and hose cabinet",
    category: "Hydrants & Hose Reels",
    image: yardHydrant,
    imageAlt: "Red hydrant valve beside a hose cabinet with two coiled hoses inside",
    isSample: true,
  },
  {
    id: "sample-gas-suppression",
    title: "Gas suppression cylinders",
    category: "Gas Suppression",
    image: gasCylinders,
    imageAlt: "Technician checking an open red control panel beside gas suppression cylinders",
    isSample: true,
  },
  {
    id: "sample-manual-call-point",
    title: "Manual call point",
    category: "Fire Detection & Alarm",
    image: callPoint,
    imageAlt: "Red manual call point fixed to a plain white wall",
    isSample: true,
  },
  {
    id: "sample-hose-rack",
    title: "Hose rack and extinguisher",
    category: "Hydrants & Hose Reels",
    image: hoseRack,
    imageAlt: "Fire hose folded on a rack beside a brass valve and a red fire extinguisher",
    isSample: true,
  },
  {
    id: "sample-hvac-outdoor-units",
    title: "Rooftop outdoor units",
    category: "HVAC Works",
    image: hvacOutdoorUnits,
    imageAlt: "Row of air conditioning outdoor units on a roof under a blue sky",
    isSample: true,
  },
];
