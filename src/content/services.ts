import type { StaticImageData } from "next/image";
import annualMaintenanceImage from "@/assets/images/services/annual-maintenance.jpg";
import fireAlarmImage from "@/assets/images/services/fire-alarm.jpg";
import fireFightingImage from "@/assets/images/services/fire-fighting.jpg";
import fireExtinguisherRefillingImage from "@/assets/images/services/fire-extinguisher-refilling.jpg";
import fireExtinguisherSupplyImage from "@/assets/images/services/fire-extinguisher-supply.jpg";
import fireSuppressionImage from "@/assets/images/services/fire-suppression.jpg";
import hvacImage from "@/assets/images/services/hvac.jpg";
import mepImage from "@/assets/images/services/mep.jpg";
import type { RequirementType } from "@/lib/enquiry/schema";

export type ServiceId =
  | "mep"
  | "fire-fighting"
  | "fire-alarm"
  | "fire-suppression"
  | "fire-extinguisher-supply"
  | "fire-extinguisher-refilling"
  | "hvac"
  | "annual-maintenance";

/** The order in which the owner wants the business presented. */
export const SERVICE_GROUPS = ["mep", "fire", "hvac", "amc"] as const;

export type ServiceGroup = (typeof SERVICE_GROUPS)[number];

export const serviceGroupTitles: Readonly<Record<ServiceGroup, string>> = {
  mep: "Mechanical, electrical and plumbing",
  fire: "Fire fighting and protection",
  hvac: "Heating, ventilation and air conditioning",
  amc: "Yearly maintenance",
};

export type Faq = { readonly question: string; readonly answer: string };

export type Service = {
  readonly id: ServiceId;
  readonly group: ServiceGroup;
  /** False for services that depend on regular visits or pickup, which stay within Delhi NCR. */
  readonly isPanIndia: boolean;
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
    id: "mep",
    group: "mep",
    isPanIndia: true,
    name: "MEP Works",
    summary: "Mechanical, electrical and plumbing works, taken on as one package or trade by trade.",
    overview:
      "Most MEP work disappears behind walls and ceilings, where a mistake is expensive to reach. We plan the routes of each trade against the others, install to the approved drawings, and check the work before it is covered.",
    image: mepImage,
    imageAlt: "Insulated metal pipework with neat bends mounted on a plant room wall",
    scope: [
      { name: "Plumbing and water supply", detail: "Pipework that brings water from the tanks to each outlet." },
      { name: "Drainage systems", detail: "Soil, waste and rainwater lines laid to the required slope." },
      { name: "Electrical installation", detail: "Electrical works coordinated with the mechanical and plumbing trades." },
      { name: "Pipe fabrication and erection", detail: "MS and GI pipework fabricated, supported and erected." },
      { name: "Material supply", detail: "Materials supplied with the installation, as listed in the BOQ." },
      { name: "Testing and commissioning", detail: "Systems tested and commissioned before handover." },
    ],
    quoteInputs: ["MEP drawings and BOQ", "Trades you need: mechanical, electrical, plumbing or all", "Built-up area and number of floors"],
    faqs: [
      {
        question: "Can you take the complete MEP package?",
        answer: "Yes. You can give us the mechanical, electrical and plumbing works together, with fire fighting and HVAC if you need them, or only one trade.",
      },
      {
        question: "Do you supply the material as well?",
        answer: "Yes, if the BOQ asks for it. Tell us which items you will supply, and we price the rest with the installation.",
      },
      {
        question: "What do you need for a quotation?",
        answer: "The approved drawings and the BOQ are best. If you do not have them, send the site location, the built-up area and the trades you need. We can check the rest during a site inspection.",
      },
    ],
    requirement: "MEP Works",
    seo: {
      title: "MEP Contractors in Noida & Delhi NCR",
      description: "Plumbing, drainage, electrical installation and pipe fabrication for commercial, residential and infrastructure projects in Noida, Delhi NCR and pan-India.",
    },
    enabled: true,
  },
  {
    id: "fire-fighting",
    group: "fire",
    isPanIndia: true,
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
    group: "fire",
    isPanIndia: true,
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
    group: "fire",
    isPanIndia: true,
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
    group: "fire",
    isPanIndia: false,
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
    group: "fire",
    isPanIndia: false,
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
    id: "hvac",
    group: "hvac",
    isPanIndia: true,
    name: "HVAC Works",
    summary: "Air conditioning and ventilation systems, installed to the approved drawings.",
    overview:
      "Ducts take up more ceiling space than any other service, so the sequence matters. We plan duct and pipe routes against the other trades before installation starts, then work floor by floor to the approved drawings.",
    image: hvacImage,
    imageAlt: "Large insulated ventilation ducts running up the outside of a commercial building",
    scope: [
      { name: "HVAC system installation", detail: "Air conditioning equipment positioned, supported and connected." },
      { name: "Ventilation systems", detail: "Fresh air and exhaust systems for the areas shown on the drawings." },
      { name: "Ducting", detail: "Ducts with their supports, dampers, grilles and diffusers." },
      { name: "Material supply", detail: "Materials supplied with the installation, as listed in the BOQ." },
      { name: "Testing and commissioning", detail: "Systems run, checked and commissioned before handover." },
      { name: "Maintenance", detail: "Servicing of installed systems, with the scope agreed in the quotation." },
    ],
    quoteInputs: ["HVAC layout or tonnage requirement", "Built-up area and number of floors", "Equipment make, if already selected"],
    faqs: [
      {
        question: "Do you prepare the HVAC design?",
        answer: "We install to the approved drawings issued by your consultant. If you do not have drawings yet, tell us in the enquiry and we will agree the next step before quoting.",
      },
      {
        question: "Can HVAC go together with MEP and fire fighting?",
        answer: "Yes. Duct, pipe and sprinkler routes share the same ceiling, so planning them together helps avoid clashes on site.",
      },
      {
        question: "What do you need for a quotation?",
        answer: "The HVAC layout or the tonnage, the built-up area and the number of floors. Tell us the equipment make if it is already selected.",
      },
    ],
    requirement: "HVAC Works",
    seo: {
      title: "HVAC Contractors in Noida & Delhi NCR",
      description: "Air conditioning, ventilation and ducting installation for commercial, residential and infrastructure projects in Noida, Delhi NCR and pan-India.",
    },
    enabled: true,
  },
  {
    id: "annual-maintenance",
    group: "amc",
    isPanIndia: false,
    name: "Annual Maintenance Contracts",
    summary: "A non-comprehensive AMC for MEP, fire protection and HVAC systems: scheduled inspection, testing and preventive servicing under one agreement.",
    overview:
      "Pumps, pipework, ventilation and fire systems all wear with time, and fire systems sit unused yet still have to work the first time. Our AMC sets out which systems we look after, how often we visit and what we check, so that faults are found early. Refills, spare parts and repairs are quoted separately.",
    image: annualMaintenanceImage,
    imageAlt: "Corridor corner with a fire extinguisher, call point and fire action notices",
    scope: [
      { name: "Scheduled inspection", detail: "Visits at the intervals written into the agreement." },
      { name: "Functional testing", detail: "Pumps, valves, panels, fans and alarm devices tested as agreed." },
      { name: "Preventive servicing", detail: "Cleaning, adjustment and routine servicing during each visit." },
      { name: "Systems covered", detail: "MEP services, HVAC, hydrants, sprinklers, fire alarms, gas suppression and extinguishers." },
      { name: "Visit records", detail: "What was checked, what was found and what needs your approval." },
    ],
    quoteInputs: ["List of installed MEP, fire and HVAC systems", "Last service report, if you have one", "Number of buildings and floors"],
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
      title: "MEP, Fire & HVAC AMC in Delhi NCR",
      description: "Annual maintenance contracts for MEP, fire protection and HVAC systems in Noida and Delhi NCR: scheduled inspection, testing and preventive servicing.",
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
