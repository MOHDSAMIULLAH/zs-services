import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { BRAND_MARK } from "@/lib/brand-mark";

it("browser tab icon uses the same mark as the website", () => {
  const icon = readFileSync("src/app/icon.svg", "utf8");
  expect(icon).toContain(`d="${BRAND_MARK.basePath}"`);
  expect(icon).toContain(`d="${BRAND_MARK.accentPath}"`);
  expect(icon).toContain(`fill="${BRAND_MARK.accentColor}"`);
});

it("the site accent is the same green as the logo", () => {
  const theme = readFileSync("src/app/globals.css", "utf8");
  expect(theme).toContain(`--color-green: ${BRAND_MARK.accentColor};`);
});
