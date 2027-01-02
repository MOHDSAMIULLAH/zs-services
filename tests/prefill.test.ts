import { describe, expect, it } from "vitest";
import { requirementTemplates } from "@/content/enquiry-templates";
import { enquiryTopics } from "@/content/partnerships";
import { isPrefilledText, readPrefill } from "@/lib/enquiry/prefill";

const fromQuery = (query: string) => readPrefill(new URLSearchParams(query));

describe("enquiry prefill", () => {
  it("adds the details template for refills and maintenance", () => {
    const refill = fromQuery("requirement=Fire+Extinguisher+Refilling");
    expect(refill?.requirement).toBe("Fire Extinguisher Refilling");
    expect(refill?.opening).toContain("Last refill date:");
    expect(fromQuery("requirement=Annual+Maintenance+Contract")?.opening).toContain("Last service date:");
  });

  it("adds the details template for a site visit", () => {
    const visit = fromQuery("requirement=Site+Visit");
    expect(visit?.requirement).toBe("Site Visit");
    expect(visit?.opening).toContain("Preferred date and time:");
  });

  it("leaves the details empty for a requirement without a template", () => {
    expect(fromQuery("requirement=Fire+Fighting")).toEqual({ requirement: "Fire Fighting", opening: "" });
    expect(fromQuery("requirement=MEP+Works")).toEqual({ requirement: "MEP Works", opening: "" });
    expect(fromQuery("requirement=HVAC+Works")).toEqual({ requirement: "HVAC Works", opening: "" });
  });

  it("reads topics, and ignores unknown or retired values", () => {
    expect(fromQuery("topic=maintenance")).toEqual(enquiryTopics.maintenance);
    expect(fromQuery("topic=toString")).toBeNull();
    expect(fromQuery("requirement=Commercial+Painting")).toBeNull();
    expect(fromQuery("")).toBeNull();
  });

  it("tells our own text from the visitor's", () => {
    const template = requirementTemplates["Fire Extinguisher Refilling"] ?? "";
    expect(isPrefilledText("")).toBe(true);
    expect(isPrefilledText(template)).toBe(true);
    // Browsers report textarea line breaks as \n, but pasted or restored text can carry \r\n.
    expect(isPrefilledText(template.replaceAll("\n", "\r\n"))).toBe(true);
    expect(isPrefilledText(`${template} 12 units`)).toBe(false);
    expect(isPrefilledText("Ten units in Okhla")).toBe(false);
  });
});
