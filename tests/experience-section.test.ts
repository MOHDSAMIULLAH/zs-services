import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { ExperienceSection } from "@/components/home/experience-section";

it("experience section reads as 10 years of experience and never claims more", () => {
  const text = renderToStaticMarkup(createElement(ExperienceSection))
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ");
  expect(text).toContain("10 Years of experience");
  expect(text).toContain("around 10 years of experience to MEP, fire fighting and HVAC works");
  expect(text).toContain("21 Delhi Metro stations, ongoing projects");
  expect(text).toContain("6 Cities served in Delhi NCR");
  expect(text).toContain("3 Core trades: MEP, fire fighting and HVAC");
  expect(text).not.toMatch(/10\s*\+|more than 10|over 10/i);
});
