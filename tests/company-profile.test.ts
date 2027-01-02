import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import CompanyProfilePage from "@/app/company-profile/page";
import { currentSites } from "@/content/current-work";
import { projectExperience, workExperience } from "@/content/project-experience";
import { services } from "@/content/services";

const text = renderToStaticMarkup(createElement(CompanyProfilePage))
  .replace(/<[^>]+>/g, " ")
  .replaceAll("&amp;", "&")
  .replace(/\s+/g, " ");

it("company profile leads with the 10 years and never claims more", () => {
  expect(text.indexOf("Around 10 years")).toBeGreaterThan(-1);
  expect(text.indexOf("Around 10 years")).toBeLessThan(text.indexOf("About ZS Services"));
  expect(text).not.toMatch(/10\s*\+|more than 10|over 10/i);
});

it("company profile lists every site, project, kind of work and service", () => {
  const names = [
    ...currentSites.map(({ name }) => name),
    ...projectExperience.map(({ name }) => name),
    ...workExperience,
    ...services.map(({ name }) => name),
  ];
  for (const name of names) expect(text).toContain(name);
});

it("company profile uses no photograph that needs a printed credit", () => {
  const source = readFileSync("src/app/company-profile/page.tsx", "utf8");
  expect(source).not.toMatch(/services\/(fire-|annual)|metro-transit|metro-platform|metro-hose-reel/);
});

it("company profile puts mission and vision right after the about page", () => {
  const about = text.indexOf("About ZS Services");
  const missionPage = text.indexOf("Mission and vision");
  expect(missionPage).toBeGreaterThan(about);
  expect(missionPage).toBeLessThan(text.indexOf("Our experience"));
});

it("company profile gives our strengths a heading of their own", () => {
  const html = renderToStaticMarkup(createElement(CompanyProfilePage));
  expect(html).toMatch(/<h2[^>]*>Our strengths<\/h2>/);
});
