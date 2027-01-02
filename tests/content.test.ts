import { readFileSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import nextConfig from "../next.config";
import sitemap from "@/app/sitemap";
import { mainNavigation } from "@/config/navigation";
import { companyProfilePath, serviceLocations, siteConfig } from "@/config/site";
import { requirementTemplates } from "@/content/enquiry-templates";
import { serviceGuides } from "@/content/guides";
import { findServiceArea, serviceAreaPath, serviceAreas } from "@/content/locations";
import { projectExperience, workExperience } from "@/content/project-experience";
import { PROJECT_CATEGORIES, projects } from "@/content/projects";
import { SERVICE_GROUPS, servicePath, services, servicesInGroup } from "@/content/services";
import { startingPoints } from "@/content/starting-points";
import { REQUIREMENT_TYPES } from "@/lib/enquiry/schema";

const REMOVED_SERVICES = /paint|epoxy|coating|\bnoc\b|audit|labour contract/i;

describe("services", () => {
  it("are the eight the owner confirmed: MEP first, then the fire services, HVAC, and maintenance across all three", () => {
    expect(SERVICE_GROUPS).toEqual(["mep", "fire", "hvac", "amc"]);
    expect(services.map(({ id }) => id)).toEqual([
      "mep",
      "fire-fighting",
      "fire-alarm",
      "fire-suppression",
      "fire-extinguisher-supply",
      "fire-extinguisher-refilling",
      "hvac",
      "annual-maintenance",
    ]);
  });

  it("offer yearly maintenance for MEP, fire and HVAC systems", () => {
    const amc = services.find(({ id }) => id === "annual-maintenance");
    for (const text of [amc?.summary, amc?.seo.description, requirementTemplates["Annual Maintenance Contract"]]) {
      expect(text).toMatch(/MEP/);
      expect(text).toMatch(/fire/i);
      expect(text).toMatch(/HVAC/);
    }
  });

  it("keep the same order in the enquiry form", () => {
    expect(REQUIREMENT_TYPES).toEqual([...services.map(({ requirement }) => requirement), "Site Visit", "Other"]);
  });

  it("all belong to a group shown on the Services page", () => {
    expect(SERVICE_GROUPS.flatMap((group) => servicesInGroup(group))).toEqual(services);
  });

  it("no longer offer anything that was removed, in the copy or in the enquiry form", () => {
    expect(JSON.stringify(services)).not.toMatch(REMOVED_SERVICES);
    expect(REQUIREMENT_TYPES.join()).not.toMatch(REMOVED_SERVICES);
  });

  it("each have their own enquiry option and at least three questions answered", () => {
    expect(new Set(services.map(({ requirement }) => requirement)).size).toBe(services.length);
    for (const { faqs } of services) expect(faqs.length).toBeGreaterThanOrEqual(3);
  });

  it("send retired pages to the service that replaced them or to the list, and never redirect a live one", async () => {
    const redirects = (await nextConfig.redirects?.()) ?? [];
    const livePaths = new Set(services.map(({ id }) => servicePath(id)));
    expect(Object.fromEntries(redirects.map(({ source, destination }) => [source, destination]))).toEqual({
      "/services/plumbing": "/services/mep",
      "/services/electrical": "/services/mep",
      "/services/mechanical-hvac": "/services/hvac",
      "/services/commercial-painting": "/services",
      "/services/industrial-painting": "/services",
      "/services/residential-exterior-painting": "/services",
      "/services/manpower-site-support": "/services",
    });
    for (const { source, destination } of redirects) {
      expect(livePaths.has(source)).toBe(false);
      expect(destination === "/services" || livePaths.has(destination)).toBe(true);
    }
  });

  it("back every starting point with an enabled service", () => {
    const ids = new Set(services.map(({ id }) => id));
    expect(startingPoints.length).toBeGreaterThan(0);
    expect(startingPoints.every(({ serviceId }) => ids.has(serviceId))).toBe(true);
  });
});

describe("guides", () => {
  it("name a source and fill every table cell", () => {
    for (const { sources, columns, rows } of Object.values(serviceGuides)) {
      expect(sources.length).toBeGreaterThan(0);
      for (const row of rows) expect(row).toHaveLength(columns.length);
    }
  });
});

describe("service areas", () => {
  it("only have a page where confirmed local work backs it", () => {
    expect(serviceAreas.map(({ slug }) => slug)).toEqual(["noida", "delhi"]);
    for (const { localWork } of serviceAreas) expect(localWork.length).toBeGreaterThan(0);
  });

  it("match a city on the service map and resolve from their own path", () => {
    const cities = new Set(serviceLocations.map(({ name }) => name));
    for (const area of serviceAreas) {
      expect(cities.has(area.name)).toBe(true);
      expect(findServiceArea(serviceAreaPath(area.slug).split("/").at(-1) ?? "")).toBe(area);
    }
    expect(findServiceArea("gurugram")).toBeUndefined();
  });
});

describe("experience", () => {
  it("lists the 21 Delhi Metro stations and every client row of the owner's company profile", () => {
    expect(projectExperience.map(({ name, scope }) => [name, scope])).toEqual([
      ["Delhi Metro", "Projects at 21 stations"],
      ["Noida Metro Rail Corporation (NMRC)", "Fire fighting installation, hydrant pipeline and fabrication works"],
      ["NBCC, Netaji Nagar", "Fire fighting pipeline, fire hose cabinet (FHC) installation and painting works"],
      ["GPOA Project", "Fire protection system installation and execution"],
      ["Commercial projects", "Fire fighting and plumbing works"],
      ["Residential projects", "Plumbing, fire protection and MEP installation"],
    ]);
  });

  it("lists all nine kinds of work in the owner's company profile", () => {
    expect(new Set(workExperience).size).toBe(9);
  });
});

describe("projects", () => {
  it("use every gallery filter", () => {
    expect(new Set(projects.map(({ category }) => category))).toEqual(new Set(PROJECT_CATEGORIES));
  });
});

it("company profile download has nineteen A4 pages and no blank Letter page", () => {
  const pdf = readFileSync(`public${companyProfilePath}`, "latin1");
  const pageSizes = [...pdf.matchAll(/\/MediaBox ?\[0 0 ([\d.]+) ([\d.]+)\]/g)].map(([, width, height]) => [
    Math.round(Number(width)),
    Math.round(Number(height)),
  ]);
  expect(pageSizes).toEqual(Array.from({ length: 19 }, () => [595, 842]));
});

describe("portfolio", () => {
  it("is a tab in the main navigation", () => {
    expect(mainNavigation).toContainEqual({ label: "Portfolio", href: "/portfolio" });
  });

  it("may embed the company profile, while every other page stays unframeable", async () => {
    const rules = (await nextConfig.headers?.()) ?? [];
    const valueFor = (source: string, key: string) =>
      rules.find((rule) => rule.source === source)?.headers.find((header) => header.key === key)?.value;
    expect(valueFor("/:path*", "Content-Security-Policy")).toContain("frame-src 'self'");
    expect(valueFor("/:path*", "Content-Security-Policy")).toContain("frame-ancestors 'none'");
    expect(valueFor("/:path*", "X-Frame-Options")).toBe("DENY");
    expect(valueFor(companyProfilePath, "Content-Security-Policy")).toBe("frame-ancestors 'self'");
    expect(valueFor(companyProfilePath, "X-Frame-Options")).toBe("SAMEORIGIN");
    // Next.js lets the last matching rule win, so the exception has to come after the general rule.
    expect(rules.at(-1)?.source).toBe(companyProfilePath);
  });
});

it("shows the office on an embedded Google map that the security policy allows", async () => {
  const url = new URL(siteConfig.googleMapsEmbedUrl);
  expect(url.origin + url.pathname).toBe("https://www.google.com/maps/embed");
  const rules = (await nextConfig.headers?.()) ?? [];
  const policy = rules[0]?.headers.find((header) => header.key === "Content-Security-Policy")?.value;
  expect(policy).toContain(`frame-src 'self' ${url.origin}`);
});

it("lists the vendor and subcontractor page in the sitemap", () => {
  expect(sitemap().map(({ url }) => new URL(url).pathname)).toContain("/partners");
});

it("company profile download stays small enough for a phone", () => {
  expect(statSync(`public${companyProfilePath}`).size).toBeLessThan(4 * 1024 * 1024);
});
