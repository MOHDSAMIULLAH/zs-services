import type { StaticImageData } from "next/image";
import commercialBuildings from "@/assets/images/industries/commercial-buildings.jpg";
import corporateOffices from "@/assets/images/industries/corporate-offices.jpg";
import education from "@/assets/images/industries/education.jpg";
import healthcare from "@/assets/images/industries/healthcare.jpg";
import industrial from "@/assets/images/industries/industrial.jpg";
import infrastructure from "@/assets/images/industries/infrastructure.jpg";
import metroTransit from "@/assets/images/industries/metro-transit.jpg";
import residential from "@/assets/images/industries/residential.jpg";
import shoppingMalls from "@/assets/images/industries/shopping-malls.jpg";

export type Industry = {
  readonly name: string;
  /** Describes what such buildings need. Mention our own work only where it is confirmed. */
  readonly need: string;
  readonly image: StaticImageData;
  readonly imageAlt: string;
};

export const industries: readonly Industry[] = [
  { name: "Commercial Buildings", need: "Central cooling, power distribution and common-area finishing.", image: commercialBuildings, imageAlt: "Glass office towers seen from street level" },
  { name: "Residential Developments", need: "Repeatable plumbing, wiring and painting across many units.", image: residential, imageAlt: "Modern apartment block with balconies" },
  { name: "Hospitals & Healthcare", need: "Ventilation, reliable power and easily cleaned surfaces.", image: healthcare, imageAlt: "Bright, empty hospital corridor with seating" },
  { name: "Educational Institutions", need: "Work phased around terms, exams and occupied classrooms.", image: education, imageAlt: "Large brick campus building behind a lawn" },
  { name: "Corporate Offices", need: "Tight fit-out programmes with exposed or concealed services.", image: corporateOffices, imageAlt: "Office meeting area with a polished floor and wide windows" },
  { name: "Shopping Malls", need: "Large air volumes, lighting and night-time working windows.", image: shoppingMalls, imageAlt: "Shopping mall atrium with a suspended light installation" },
  { name: "Industrial Facilities", need: "Exhaust, process services, epoxy floors and protective coatings.", image: industrial, imageAlt: "Empty industrial hall with a reflective floor and strip lighting" },
  { name: "Infrastructure Projects", need: "Execution teams that fit the main contractor's sequence.", image: infrastructure, imageAlt: "Underside of a steel bridge resting on a concrete pier" },
  { name: "Metro & Transit Facilities", need: "Ventilation, power and lighting for high-traffic spaces. We currently provide MEP services at NMRC.", image: metroTransit, imageAlt: "Elevated metro track and platform edge with city buildings beyond" },
];
