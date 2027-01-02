import type { RequirementType } from "@/lib/enquiry/schema";

/** Placed in the details field so that visitors send what we need to price the work. They can edit or delete it. */
export const requirementTemplates: Partial<Readonly<Record<RequirementType, string>>> = {
  "Fire Extinguisher Supply": ["Use of the building:", "Area of each floor:", "Type and capacity, if known:", "Quantity, if known:"].join("\n"),
  "Fire Extinguisher Refilling": [
    "Extinguisher types:",
    "Capacity of each:",
    "Quantity:",
    "Last refill date:",
    "Hydrostatic test needed (yes, no or not sure):",
    "Pickup address:",
  ].join("\n"),
  "Site Visit": [
    "Preferred date and time:",
    "Type of building:",
    "Systems (MEP, fire, HVAC):",
    "Site address:",
    "New work or AMC:",
  ].join("\n"),
  "Annual Maintenance Contract": [
    "Systems to cover (MEP, fire, HVAC):",
    "Type of building and number of floors:",
    "Last service date:",
    "Current maintenance contractor, if any:",
    "Known faults:",
  ].join("\n"),
};
