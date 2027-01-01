import type { ServiceId } from "./services";

export type Guide = {
  readonly title: string;
  readonly intro: string;
  readonly caption: string;
  readonly columns: readonly string[];
  /** One cell per column. The first cell names the row. */
  readonly rows: ReadonlyArray<readonly string[]>;
  readonly note: string;
  readonly sources: ReadonlyArray<{ readonly label: string; readonly url: string }>;
};

/** Safety guidance. Publish only what the named source says, and recheck it when the standard is revised. */
export const serviceGuides: Partial<Readonly<Record<ServiceId, Guide>>> = {
  "fire-alarm": {
    title: "Conventional or addressable?",
    intro: "Both detect a fire and raise the alarm. They differ in how precisely the panel can tell you where it is.",
    caption: "Conventional and addressable fire alarm systems compared",
    columns: ["What to compare", "Conventional", "Addressable"],
    rows: [
      ["What the panel shows", "The zone in alarm", "The individual device in alarm"],
      ["How devices connect", "Circuits of detectors and call points, one per zone", "A loop, where the panel communicates with each device"],
      ["Where it is normally used", "Small buildings where the exact device need not be known", "Larger and complex buildings"],
    ],
    note: "The approved design for your building decides the system. This table is a starting point for that discussion.",
    sources: [
      {
        label: "IS 2189:2026, Automatic Fire Detection and Alarm System, Code of Practice (Bureau of Indian Standards)",
        url: "https://www.services.bis.gov.in/php/BIS_2.0/bisconnect/knowyourstandards/Indian_standards/isdetails/NjY0ODE=",
      },
    ],
  },
  "fire-extinguisher-supply": {
    title: "Which extinguisher suits which fire?",
    intro: "Fires are grouped into classes by what is burning. An extinguisher works only on the classes marked on its label.",
    caption: "Fire classes and the extinguisher types that suit them",
    columns: ["Fire class", "What is burning", "Suitable types"],
    rows: [
      ["Class A", "Solids such as wood, paper, rubber, plastics and furniture", "Water, foam, ABC powder, clean agent"],
      ["Class B", "Flammable liquids such as petrol, diesel, acetone and wax", "Foam, powder, clean agent, CO2"],
      ["Class C", "Flammable gases such as LPG, natural gas and propane", "Powder, clean agent, CO2"],
      ["Class D", "Metals such as magnesium, aluminium, zinc and sodium", "Special dry powder made for metal fires"],
      ["Class F", "Cooking oils and fats in kitchens", "Wet chemical"],
    ],
    note: "Never use water on live electrical equipment. Use this table as a general guide: the label on the extinguisher and the current IS 2190 decide what is right for your premises.",
    sources: [
      {
        label: "Fire Extinguisher lesson plan (Bureau of Indian Standards)",
        url: "https://www.bis.gov.in/wp-content/uploads/2024/05/Fire-Extinguisher-Corrected-16-Pg-DMS_organized.pdf",
      },
      {
        label: "IS 2190:2024, First-aid Fire Extinguishers, Code of Practice (Bureau of Indian Standards)",
        url: "https://www.services.bis.gov.in/php/BIS_2.0/bisconnect/knowyourstandards/Indian_standards/isdetails/MzIyMDU=",
      },
    ],
  },
};
