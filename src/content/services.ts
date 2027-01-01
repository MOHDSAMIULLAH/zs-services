import type { StaticImageData } from "next/image";
import annualMaintenanceImage from "@/assets/images/services/annual-maintenance.jpg";
import fireAlarmImage from "@/assets/images/services/fire-alarm.jpg";
import fireFightingImage from "@/assets/images/services/fire-fighting.jpg";
import fireExtinguisherRefillingImage from "@/assets/images/services/fire-extinguisher-refilling.jpg";
import fireExtinguisherSupplyImage from "@/assets/images/services/fire-extinguisher-supply.jpg";
import fireSuppressionImage from "@/assets/images/services/fire-suppression.jpg";
import type { RequirementType } from "@/lib/enquiry/schema";

export type ServiceId =
  | "fire-fighting"
  | "fire-alarm"
  | "fire-suppression"
  | "fire-extinguisher-supply"
  | "fire-extinguisher-refilling"
  | "annual-maintenance";

export const SERVICE_GROUPS = ["systems", "upkeep"] as const;

export type ServiceGroup = (typeof SERVICE_GROUPS)[number];

export const serviceGroupTitles: Readonly<Record<ServiceGroup, string>> = {
  systems: "Fire protection systems",
  upkeep: "Extinguishers and maintenance",
};

export type Faq = { readonly question: string; readonly answer: string };

export type Service = {
  readonly id: ServiceId;
  readonly group: ServiceGroup;
  readonly name: string;
  readonly summary: string;
  readonly overview: string;
  readonly image: StaticImageData;
  readonly imageAlt: string;
  readonly scope: ReadonlyArray<{ readonly name: string; readonly detail: string }>;
  /** What helps the team price the work. Shown beside the enquiry prompt. */
  readonly quoteInputs: readonly string[];
  readonly faqs: readonly Faq[];
  /** Option pre-selected in the enquiry form. */
  readonly requirement: RequirementType;
  readonly seo: { readonly title: string; readonly description: string };
  /** Set to false to remove a service the business is not equipped or qualified to execute. */
  readonly enabled: boolean;
};

const allServices: readonly Service[] = [
  {
    id: "fire-fighting",
    group: "systems",
    name: "Fire Fighting Systems",
    summary: "Hydrant, sprinkler and hose cabinet systems, from the pump room to the last sprinkler head.",
    overview:
      "Fire-fighting pipework has to follow the approved design exactly, in ceilings that are already crowded. We fabricate, install and test to the drawings issued by your consultant, and coordinate with the parties responsible for approval.",
    image: fireFightingImage,
    imageAlt: "Fire pump room with red hydrant pumps, control panels and steel pipework",
    scope: [
      { name: "Fire hydrant systems", detail: "Wet risers, landing valves and yard hydrant pipework." },
      { name: "Fire sprinkler systems", detail: "Range pipes, drops and sprinkler heads aligned with the ceiling layout." },
      { name: "Fire hose cabinets (FHC)", detail: "Cabinets, hose reels, hoses and branch pipes fixed and connected." },
      { name: "Pump room piping", detail: "Suction and delivery headers, valves, gauges and pump connections." },
      { name: "Fire-fighting pipelines", detail: "Mains and branches with supports, joints and pressure testing." },
      { name: "Changes to existing systems", detail: "Extensions, rerouting and rectification, planned around the live system." },
      { name: "Site coordination", detail: "Working with the consultant, main contractor and other trades." },
    ],
    quoteInputs: ["Approved fire-fighting drawings", "Pipe sizes and lengths from the BOQ", "Who handles testing and approvals"],
    faqs: [
      {
        question: "Do you prepare the fire-fighting design?",
        answer: "We install to the approved drawings issued by your consultant. If you do not have drawings yet, tell us in the enquiry and we will agree the next step before quoting.",
      },
      {
        question: "Can you extend or reroute an existing system?",
        answer: "Yes. We plan extensions, rerouting and rectification around the live system, and agree with you how long any part of it will be shut off.",
      },
      {
        question: "What do you need for a quotation?",
        answer: "The approved drawings, and the BOQ if you have one. Tell us who handles testing and approvals. If something is missing, we can check it during a site inspection.",
      },
    ],
    requirement: "Fire Fighting",
    seo: {
      title: "Fire Fighting Contractors in Noida & Delhi NCR",
      description: "Fire hydrant, sprinkler and hose cabinet installation to approved drawings, with pump room piping and pressure testing, across Noida, Delhi NCR and pan-India.",
    },
    enabled: true,
  },
  {
    id: "fire-alarm",
    group: "systems",
    name: "Fire Detection & Alarm",
    summary: "Conventional and addressable systems that identify signs of fire and warn people through suitable alarm devices.",
    overview:
      "We supply and install conventional and addressable fire detection and alarm systems. We follow the approved zoning, label each device to match the drawings, and check them one by one before handover.",
    image: fireAlarmImage,
    imageAlt: "White smoke detectors in rows beside three addressable fire alarm panels",
    scope: [
      { name: "Smoke and heat detectors", detail: "Detectors placed to the approved layout and clear of ducts and beams." },
      { name: "Manual call points", detail: "Call points at exits and along escape routes, as shown on the drawings." },
      { name: "Hooters and sounders", detail: "Audible and visual alarm devices for each zone." },
      { name: "Conventional and addressable panels", detail: "Control panels supplied and installed as specified in the design." },
      { name: "Alarm cabling", detail: "Conduits, cabling and terminations, kept apart from power wiring." },
      { name: "Device testing", detail: "Zone and device checks, with the results recorded for handover." },
    ],
    quoteInputs: ["Fire alarm layout or device count", "Panel type and make, if specified", "Floor plans, with occupied areas marked"],
    faqs: [
      {
        question: "Should I choose a conventional or an addressable system?",
        answer: "It depends on the size and layout of the building. A conventional panel shows the zone in alarm. An addressable panel identifies the device. The guide on this page compares them.",
      },
      {
        question: "Can you work in an occupied building?",
        answer: "Tell us which areas are occupied and when we can enter them. We plan access, noise and any shutdown with you before work starts.",
      },
      {
        question: "What do you check before handover?",
        answer: "We check each zone and device and record the results, so you receive a list that matches the labels on site.",
      },
    ],
    requirement: "Fire Alarm",
    seo: {
      title: "Fire Detection & Alarm Systems in Delhi NCR",
      description: "Conventional and addressable fire alarm supply and installation in Noida and Delhi NCR: detectors, manual call points, hooters, panels, cabling and testing.",
    },
    enabled: true,
  },
  {
    id: "fire-suppression",
    group: "systems",
    name: "Gas Suppression Systems",
    summary: "Gas-based suppression for server rooms, electrical rooms and panels, where water would do its own damage.",
    overview:
      "Some rooms cannot take water. We install cylinders, pipework, nozzles and release controls to the approved design, and check the detection and release sequence before the system is made live.",
    image: fireSuppressionImage,
    imageAlt: "Technician checking an open red control panel beside gas suppression cylinders",
    scope: [
      { name: "Server and data rooms", detail: "Suppression for rooms where equipment must be kept dry." },
      { name: "Electrical rooms and panels", detail: "Room systems and suppression fitted inside electrical panels." },
      { name: "Cylinders and manifolds", detail: "Cylinders fixed, connected and labelled as per the drawings." },
      { name: "Pipework and nozzles", detail: "Discharge pipework and nozzles set to the design layout." },
      { name: "Detection and release controls", detail: "Detectors, release panel, manual release and warning devices." },
      { name: "Functional checks", detail: "The release sequence checked without discharging the gas." },
    ],
    quoteInputs: ["Room dimensions and ceiling height", "Equipment being protected", "Approved design or agent, if specified"],
    faqs: [
      {
        question: "Which rooms suit gas suppression?",
        answer: "Rooms where water would damage the equipment, such as server rooms, electrical rooms and panels. The approved design decides the agent and the quantity.",
      },
      {
        question: "Do you release the gas to test the system?",
        answer: "No. We check the detection and release sequence without discharging the gas.",
      },
      {
        question: "What do you need for a quotation?",
        answer: "The room dimensions and ceiling height, a list of the equipment inside, and the approved design or agent if it is already specified.",
      },
    ],
    requirement: "Fire Suppression",
    seo: {
      title: "Gas Fire Suppression Systems in Delhi NCR",
      description: "Gas suppression installation for server rooms, electrical rooms and panels in Noida and Delhi NCR: cylinders, pipework, nozzles, detection and release controls.",
    },
    enabled: true,
  },
  {
    id: "fire-extinguisher-supply",
    group: "upkeep",
    name: "Fire Extinguisher Supply",
    summary: "Portable fire extinguishers selected for the fire risk, the equipment rating and your premises.",
    overview:
      "The right extinguisher depends on what could burn nearby. We look at each area, suggest a type and capacity to suit it, and fix the units where people can see and reach them.",
    image: fireExtinguisherSupplyImage,
    imageAlt: "Fire extinguisher mounted on a striped board beside no smoking and no mobile phone signs",
    scope: [
      { name: "ABC powder extinguishers", detail: "For areas with a mix of solid, liquid and gas fire risks." },
      { name: "CO2 extinguishers", detail: "For flammable liquids and electrical equipment, where residue would be a problem." },
      { name: "Water and foam extinguishers", detail: "For solid materials and, with foam, flammable liquids." },
      { name: "Other types", detail: "Clean agent for sensitive equipment or wet chemical for kitchens, subject to availability." },
      { name: "Mounting and placement", detail: "Brackets, stands and signs fixed at the agreed locations." },
    ],
    quoteInputs: ["Use of the building and area of each floor", "Type, capacity and quantity, if you know them", "Any extinguishers already on site"],
    faqs: [
      {
        question: "Which extinguisher do I need?",
        answer: "Start with what could burn in that area. The guide on this page lists the fire classes and the types that suit them. Share your floor plans and we will suggest a mix.",
      },
      {
        question: "Can you quote if I do not know the quantity?",
        answer: "Yes. Send the use of the building and the area of each floor. We confirm the number and the positions during a site inspection.",
      },
      {
        question: "Can new units and refilling go in one quotation?",
        answer: "Yes. Tell us how many units you already have and their last refill dates. We list new units, refills and mounting separately.",
      },
    ],
    requirement: "Fire Extinguisher Supply",
    seo: {
      title: "Fire Extinguisher Supply in Noida & Delhi NCR",
      description: "Portable fire extinguishers for offices, factories, shops and housing societies in Delhi NCR: ABC powder, CO2, water and foam, supplied and mounted.",
    },
    enabled: true,
  },
  {
    id: "fire-extinguisher-refilling",
    group: "upkeep",
    name: "Fire Extinguisher Refilling",
    summary: "Refilling, servicing and hydrostatic testing, with pickup and delivery across Delhi NCR.",
    overview:
      "An extinguisher that has been used, has lost pressure or is past its due date cannot be relied on. We collect your units, check their condition, refill and test them as needed, and bring them back.",
    image: fireExtinguisherRefillingImage,
    imageAlt: "Group of used red fire extinguishers with black hoses standing on a workshop floor",
    scope: [
      { name: "Refilling", detail: "Used, discharged or due units refilled with the agent they are marked for." },
      { name: "Servicing", detail: "Body, valve, hose, pin, seal and pressure gauge checked." },
      { name: "Hydrostatic testing", detail: "Pressure testing of cylinders that are due for it, with the result recorded." },
      { name: "Pickup and delivery", detail: "Collection from your premises in Delhi NCR, and return after the work." },
      { name: "Condition report", detail: "Damaged or unsafe cylinders reported to you, not refilled." },
    ],
    quoteInputs: ["Number, type and capacity of the units", "Last refill dates on the labels", "Pickup address and access timings"],
    faqs: [
      {
        question: "How does pickup and delivery work?",
        answer: "Send the number, type and capacity of your extinguishers and the pickup address. We confirm the scope, the price and the pickup and return timing before we collect anything.",
      },
      {
        question: "When does an extinguisher need refilling?",
        answer: "After any use, when it has lost pressure, or when it reaches the due date for its type. Check the label and the gauge, or send us a photograph.",
      },
      {
        question: "What is hydrostatic testing?",
        answer: "The cylinder is filled with water and pressurised to check that it can still hold pressure safely. We tell you which of your units are due for it.",
      },
      {
        question: "Will my building be without extinguishers?",
        answer: "Tell us if every unit is due at the same time. We can collect them in batches, so that some stay in place.",
      },
    ],
    requirement: "Fire Extinguisher Refilling",
    seo: {
      title: "Fire Extinguisher Refilling in Delhi NCR",
      description: "Fire extinguisher refilling, servicing and hydrostatic testing with pickup and delivery across Noida, Delhi, Gurugram, Ghaziabad and Faridabad.",
    },
    enabled: true,
  },
  {
    id: "annual-maintenance",
    group: "upkeep",
    name: "Annual Maintenance Contracts",
    summary: "A non-comprehensive AMC that brings scheduled inspection, testing and preventive servicing under one agreement.",
    overview:
      "Fire systems sit unused for years and still have to work the first time. Our AMC sets out which systems we look after, how often we visit and what we check, so that faults are found before an emergency. Refills, spare parts and repairs are quoted separately.",
    image: annualMaintenanceImage,
    imageAlt: "Corridor corner with a fire extinguisher, call point and fire action notices",
    scope: [
      { name: "Scheduled inspection", detail: "Visits at the intervals written into the agreement." },
      { name: "Functional testing", detail: "Pumps, valves, panels and alarm devices tested as agreed." },
      { name: "Preventive servicing", detail: "Cleaning, adjustment and routine servicing during each visit." },
      { name: "Systems covered", detail: "Hydrants, sprinklers, fire alarms, gas suppression and extinguishers." },
      { name: "Visit records", detail: "What was checked, what was found and what needs your approval." },
    ],
    quoteInputs: ["List of installed fire systems", "Last service report, if you have one", "Number of buildings and floors"],
    faqs: [
      {
        question: "What does non-comprehensive mean?",
        answer: "The contract covers scheduled inspection, testing and preventive servicing. Refills, spare parts, replacements and repairs are quoted separately, and we do them only after you approve.",
      },
      {
        question: "How often will you visit?",
        answer: "The schedule is agreed for each site, based on the systems installed, and written into the contract.",
      },
      {
        question: "Can you take over from another contractor?",
        answer: "Share the last service report and a list of known faults. We inspect the systems first, then confirm in the quotation what the contract can cover.",
      },
    ],
    requirement: "Annual Maintenance Contract",
    seo: {
      title: "Fire Safety AMC in Noida & Delhi NCR",
      description: "Annual maintenance contracts for hydrants, sprinklers, fire alarms, gas suppression and extinguishers in Delhi NCR: scheduled inspection, testing and servicing.",
    },
    enabled: true,
  },
];

export const services: readonly Service[] = allServices.filter((service) => service.enabled);

export function findService(id: string): Service | undefined {
  return services.find((service) => service.id === id);
}

export function servicesInGroup(group: ServiceGroup): readonly Service[] {
  return services.filter((service) => service.group === group);
}

export function servicePath(id: ServiceId): string {
  return `/services/${id}`;
}
