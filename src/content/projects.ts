import type { StaticImageData } from "next/image";
import commercialPaintingOffice from "@/assets/images/projects/sample-commercial-painting-office.jpg";
import cableTray from "@/assets/images/projects/sample-electrical-cable-tray.jpg";
import switchRoom from "@/assets/images/projects/sample-electrical-switch-room.jpg";
import ducting from "@/assets/images/projects/sample-hvac-ducting.jpg";
import outdoorUnits from "@/assets/images/projects/sample-hvac-outdoor-units.jpg";
import floorCoating from "@/assets/images/projects/sample-industrial-floor-coating.jpg";
import interiorFinishing from "@/assets/images/projects/sample-interior-finishing.jpg";
import plantPiping from "@/assets/images/projects/sample-mep-plant-piping.jpg";
import plumbingPlantRoom from "@/assets/images/projects/sample-plumbing-plant-room.jpg";

export const PROJECT_CATEGORIES = [
  "MEP Installation",
  "HVAC Systems",
  "Electrical Works",
  "Plumbing Works",
  "Commercial Painting",
  "Industrial Painting",
  "Interior Finishing",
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
    id: "sample-floor-coating",
    title: "Factory floor coating",
    category: "Industrial Painting",
    image: floorCoating,
    imageAlt: "Factory hall with a glossy green coated floor and yellow line markings",
    isSample: true,
  },
  {
    id: "sample-hvac-outdoor-units",
    title: "Rooftop outdoor units",
    category: "HVAC Systems",
    image: outdoorUnits,
    imageAlt: "Row of air conditioning outdoor units on a roof under a blue sky",
    isSample: true,
  },
  {
    id: "sample-switch-room",
    title: "Electrical switch room",
    category: "Electrical Works",
    image: switchRoom,
    imageAlt: "Switch room lined with electrical control panels on both sides",
    isSample: true,
  },
  {
    id: "sample-plant-piping",
    title: "Plant equipment and piping",
    category: "MEP Installation",
    image: plantPiping,
    imageAlt: "Stainless steel pipes, valves and motors in a process plant",
    isSample: true,
  },
  {
    id: "sample-interior-finishing",
    title: "Office interior finishing",
    category: "Interior Finishing",
    image: interiorFinishing,
    imageAlt: "Finished office corridor with black framed glass partitions",
    isSample: true,
  },
  {
    id: "sample-plumbing-plant-room",
    title: "Plant room pipework",
    category: "Plumbing Works",
    image: plumbingPlantRoom,
    imageAlt: "Pipes, valves, pumps and gauges in a plant room with yellow walls",
    isSample: true,
  },
  {
    id: "sample-hvac-ducting",
    title: "Exposed services in an atrium",
    category: "HVAC Systems",
    image: ducting,
    imageAlt: "Large insulated pipes suspended below the ceiling of a bright atrium",
    isSample: true,
  },
  {
    id: "sample-office-painting",
    title: "Office wall painting",
    category: "Commercial Painting",
    image: commercialPaintingOffice,
    imageAlt: "Open office floor with dark painted walls and a pale floor",
    isSample: true,
  },
  {
    id: "sample-cable-tray",
    title: "Overhead cable tray",
    category: "Electrical Works",
    image: cableTray,
    imageAlt: "Cable ladder carrying blue and orange cables below a ceiling",
    isSample: true,
  },
];
