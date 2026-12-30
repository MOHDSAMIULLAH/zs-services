import type { StaticImageData } from "next/image";
import commercialPaintingImage from "@/assets/images/services/commercial-painting.jpg";
import electricalImage from "@/assets/images/services/electrical.jpg";
import fireFightingImage from "@/assets/images/services/fire-fighting.jpg";
import industrialPaintingImage from "@/assets/images/services/industrial-painting.jpg";
import manpowerImage from "@/assets/images/services/manpower.jpg";
import hvacImage from "@/assets/images/services/mechanical-hvac.jpg";
import plumbingImage from "@/assets/images/services/plumbing.jpg";
import exteriorPaintingImage from "@/assets/images/services/residential-exterior-painting.jpg";
import type { RequirementType } from "@/lib/enquiry/schema";

export type ServiceId =
  | "mechanical-hvac"
  | "electrical"
  | "plumbing"
  | "fire-fighting"
  | "commercial-painting"
  | "industrial-painting"
  | "residential-exterior-painting"
  | "manpower-site-support";

export type ServiceGroup = "mep" | "finishing";

export const serviceGroupTitles: Readonly<Record<ServiceGroup, string>> = {
  mep: "MEP services",
  finishing: "Painting, finishing and site support",
};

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
  /** Option pre-selected in the enquiry form. */
  readonly requirement: RequirementType;
  readonly seo: { readonly title: string; readonly description: string };
  /** Set to false to remove a service the business is not equipped or qualified to execute. */
  readonly enabled: boolean;
};

const allServices: readonly Service[] = [
  {
    id: "mechanical-hvac",
    group: "mep",
    name: "Mechanical & HVAC",
    summary: "Central air conditioning, VRV and VRF systems, ducting and ventilation, installed to the approved drawings.",
    overview:
      "Cooling and ventilation take up more ceiling space than any other service, so sequence matters. We plan duct and pipe routes against the other trades before installation starts, then execute floor by floor against the approved drawings.",
    image: hvacImage,
    imageAlt: "Large insulated ventilation ducts running up the outside of a commercial building",
    scope: [
      { name: "Central air conditioning", detail: "Air handling units, chilled water piping and air distribution for larger buildings." },
      { name: "VRV and VRF systems", detail: "Outdoor units, refrigerant piping and indoor units for zoned cooling." },
      { name: "HVAC installation", detail: "Positioning, supports, connections and insulation of heating and cooling equipment." },
      { name: "Ducting and ventilation", detail: "Supply, return and fresh air ducts with dampers, grilles and diffusers." },
      { name: "Exhaust systems", detail: "Exhaust runs for toilets, kitchens, basements and process areas." },
      { name: "HVAC maintenance", detail: "Planned servicing and repair of installed systems." },
      { name: "Mechanical equipment installation", detail: "Fans, pumps and plant room equipment set, aligned and connected." },
    ],
    quoteInputs: ["HVAC layout or tonnage requirement", "Built-up area and number of floors", "Equipment make, if already selected"],
    requirement: "HVAC",
    seo: {
      title: "HVAC Contractors in Noida & Delhi NCR",
      description: "HVAC installation, ducting, ventilation, VRV and VRF execution for commercial and industrial projects in Noida and across Delhi NCR. Send your drawings or BOQ for a quotation.",
    },
    enabled: true,
  },
  {
    id: "electrical",
    group: "mep",
    name: "Electrical",
    summary: "Wiring, panels, cable trays, lighting and earthing, from incoming supply to the final point.",
    overview:
      "Electrical work touches every room and every other trade. We execute containment, cabling, panels and final connections in a planned order, so walls and ceilings close once and stay closed.",
    image: electricalImage,
    imageAlt: "Gloved hands testing circuit connections inside an electrical panel",
    scope: [
      { name: "Electrical wiring", detail: "Conduits, wiring and points for power, lighting and equipment." },
      { name: "Electrical panels", detail: "Distribution boards and panels mounted, terminated and labelled." },
      { name: "Cable tray installation", detail: "Trays, ladders and supports routed clear of ducts and pipes." },
      { name: "Lighting systems", detail: "Indoor, outdoor and emergency light fittings with their controls." },
      { name: "Power distribution", detail: "Cabling from the main panel to floor and equipment panels." },
      { name: "Earthing systems", detail: "Earth pits, strips and equipment earthing as per the design." },
      { name: "Electrical maintenance", detail: "Fault finding, repair and planned checks on installed systems." },
    ],
    quoteInputs: ["Single line diagram or load details", "Electrical layout or point schedule", "Site stage: shell, fit-out or occupied"],
    requirement: "Electrical",
    seo: {
      title: "Electrical Contractors in Delhi NCR",
      description: "Electrical contractors for wiring, panels, cable trays, lighting, power distribution and earthing on commercial, industrial and residential projects across Delhi NCR.",
    },
    enabled: true,
  },
  {
    id: "plumbing",
    group: "mep",
    name: "Plumbing",
    summary: "Water supply, drainage, sanitary and pump installation for new buildings and renovations.",
    overview:
      "Most plumbing disappears behind finishes, where a missed joint is expensive to reach. We complete and check each line before it is covered, and coordinate slopes, shafts and sleeves with the civil team early.",
    image: plumbingImage,
    imageAlt: "Insulated metal pipework with neat bends mounted on a plant room wall",
    scope: [
      { name: "Water supply systems", detail: "Tanks, risers and distribution lines to each outlet." },
      { name: "Plumbing installation", detail: "Internal pipework for toilets, pantries, kitchens and utility areas." },
      { name: "Drainage systems", detail: "Soil, waste and rainwater lines laid to the required slope." },
      { name: "Sanitary installation", detail: "Fixtures and fittings set, connected and checked." },
      { name: "Pump installation", detail: "Transfer and booster pumps with valves and controls." },
      { name: "Water pipeline networks", detail: "External and internal pipelines linking source, storage and buildings." },
    ],
    quoteInputs: ["Plumbing layout or fixture count", "Pipe material specified in the BOQ", "Tank, shaft and pump room locations"],
    requirement: "Plumbing",
    seo: {
      title: "Plumbing Contractors in Noida & Delhi NCR",
      description: "Plumbing contractors for water supply, drainage, sanitary and pump installation on commercial and residential building projects in Noida and across Delhi NCR.",
    },
    enabled: true,
  },
  {
    id: "fire-fighting",
    group: "mep",
    name: "Fire Fighting",
    summary: "Hydrant and sprinkler pipework, installed to the approved design and coordinated with the other services.",
    overview:
      "Fire-fighting pipework has to follow the approved design exactly, in ceilings that are already crowded. We install to the drawings issued by your consultant and coordinate with the parties responsible for testing and approval.",
    image: fireFightingImage,
    imageAlt: "Fire pump room with red hydrant pumps, control panels and steel pipework",
    scope: [
      { name: "Fire hydrant systems", detail: "Hydrant risers, landing valves and yard hydrant pipework." },
      { name: "Sprinkler systems", detail: "Range pipes, drops and sprinkler heads aligned with the ceiling layout." },
      { name: "Fire-fighting pipeline installation", detail: "Mains, supports, valves and pump room connections." },
      { name: "Fire safety system coordination", detail: "Site coordination with the consultant, main contractor and other trades." },
    ],
    quoteInputs: ["Approved fire-fighting drawings", "Pipe sizes and lengths from the BOQ", "Testing and approval responsibilities"],
    requirement: "Fire Fighting",
    seo: {
      title: "Fire Fighting Pipeline Contractors in Delhi NCR",
      description: "Fire hydrant, sprinkler and fire-fighting pipeline installation to approved drawings, coordinated with consultants and main contractors across Delhi NCR.",
    },
    enabled: true,
  },
  {
    id: "commercial-painting",
    group: "finishing",
    name: "Commercial Painting",
    summary: "Interior painting for offices, corporate buildings and retail, planned around your handover or trading hours.",
    overview:
      "In a commercial fit-out, painting is the last trade in and the first thing people notice. We prepare surfaces properly, protect finished work around us, and phase areas so other teams and occupants can keep moving.",
    image: commercialPaintingImage,
    imageAlt: "Hand using a roller to apply fresh paint to an interior wall",
    scope: [
      { name: "Office painting", detail: "Workspaces, cabins, meeting rooms and common areas." },
      { name: "Corporate buildings", detail: "Lobbies, staircases, corridors and multi-floor repainting." },
      { name: "Retail spaces", detail: "Shop interiors and back-of-house areas, planned around opening hours." },
      { name: "Commercial interiors", detail: "Walls, ceilings and trims for new fit-outs and renovations." },
    ],
    quoteInputs: ["Paintable area or floor plans", "Paint system or brand specified", "Working hours allowed on site"],
    requirement: "Commercial Painting",
    seo: {
      title: "Commercial Painting Services in Delhi NCR",
      description: "Commercial painting contractors for offices, corporate buildings, retail and interiors in Noida and across Delhi NCR. Share your floor plans for a quotation.",
    },
    enabled: true,
  },
  {
    id: "industrial-painting",
    group: "finishing",
    name: "Industrial Painting",
    summary: "Protective coatings, epoxy flooring and PU coatings for factories, warehouses and plant areas.",
    overview:
      "An industrial coating is only as good as the surface under it. We agree the coating system with you first, then control preparation, mixing and curing so the finish suits how the area will be used.",
    image: industrialPaintingImage,
    imageAlt: "Workers in safety vests coating the floor of a large industrial building",
    scope: [
      { name: "Industrial buildings", detail: "Internal and external painting of sheds, warehouses and plant buildings." },
      { name: "Factory painting", detail: "Walls, structures and line marking, phased around production." },
      { name: "Protective coatings", detail: "Coating systems for steel and concrete exposed to wear or corrosion." },
      { name: "Epoxy flooring", detail: "Seamless epoxy floors over prepared concrete." },
      { name: "PU coatings", detail: "Polyurethane top coats where flexibility or UV resistance is needed." },
    ],
    quoteInputs: ["Floor or surface area", "Current surface condition, with photographs", "Traffic, chemical or temperature exposure"],
    requirement: "Industrial Painting",
    seo: {
      title: "Industrial Painting Contractors in Delhi NCR",
      description: "Industrial painting contractors for factory painting, protective coatings, epoxy flooring and PU coatings across Noida, Greater Noida, Ghaziabad and Delhi NCR.",
    },
    enabled: true,
  },
  {
    id: "residential-exterior-painting",
    group: "finishing",
    name: "Residential & Exterior Painting",
    summary: "Interior walls, facades, textures and waterproof coatings for homes and residential developments.",
    overview:
      "Delhi NCR facades face dust, heat and monsoon rain every year. We repair and prime before any top coat goes on, and choose working heights and access to suit the building.",
    image: exteriorPaintingImage,
    imageAlt: "Scaffolding covering the facade of a residential building during exterior work",
    scope: [
      { name: "Interior wall painting", detail: "Walls and ceilings for apartments, villas and common areas." },
      { name: "Exterior painting", detail: "Facade painting for individual homes and housing blocks." },
      { name: "Texture finishes", detail: "Textured finishes for feature walls and elevations." },
      { name: "Putty and primer", detail: "Crack filling, levelling and priming before the finish coats." },
      { name: "Waterproof coatings", detail: "Protective coats for terraces, external walls and damp-prone areas." },
    ],
    quoteInputs: ["Building height and number of units", "Photographs of the current surface", "Finish required: smooth, texture or waterproof"],
    requirement: "Other",
    seo: {
      title: "Painting Contractors in Noida",
      description: "Painting contractors for residential interiors, building exteriors, texture finishes and waterproof coatings in Noida, Greater Noida, Ghaziabad and Delhi NCR.",
    },
    enabled: true,
  },
  {
    id: "manpower-site-support",
    group: "finishing",
    name: "Manpower & Site Support",
    summary: "Technicians, electricians, plumbers, painters and helpers, deployed for the length of your project.",
    overview:
      "Main contractors need the right trades on the right days. Tell us the trades, numbers and dates, and we plan a site team around your programme, with one point of coordination.",
    image: manpowerImage,
    imageAlt: "Site workers in helmets and safety vests preparing steel on a concrete deck",
    scope: [
      { name: "Skilled technicians", detail: "Trade technicians for installation and finishing work." },
      { name: "Electricians", detail: "Site electricians for wiring, containment and terminations." },
      { name: "HVAC technicians", detail: "Technicians for ducting, piping and equipment installation." },
      { name: "Plumbers", detail: "Plumbers for internal, external and sanitary work." },
      { name: "Painters", detail: "Painters for preparation, coating and finishing." },
      { name: "Helpers", detail: "Support for material movement and site tasks." },
      { name: "Project-based site teams", detail: "Mixed-trade teams assembled for a defined scope and period." },
    ],
    quoteInputs: ["Trades and headcount required", "Start date and expected duration", "Shift pattern and site location"],
    requirement: "Manpower Supply",
    seo: {
      title: "MEP Manpower & Site Teams in Delhi NCR",
      description: "Project-based manpower for MEP and painting work: electricians, HVAC technicians, plumbers, painters and helpers for sites in Noida and Delhi NCR.",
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
