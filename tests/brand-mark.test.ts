import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { BRAND_MARK } from "@/lib/brand-mark";

it("browser tab icon uses the same mark as the website", () => {
  const icon = readFileSync("src/app/icon.svg", "utf8");
  expect(icon).toContain(`d="${BRAND_MARK.basePath}"`);
  expect(icon).toContain(`d="${BRAND_MARK.accentPath}"`);
  expect(icon).toContain(`fill="${BRAND_MARK.accentColor}"`);
});

it.each([
  "public/logo.svg",
  "src/app/icon.svg",
  "brand/logo-mark.svg",
  "brand/logo-for-dark-background.svg",
  "brand/logo-for-light-background.svg",
])("%s uses the site green", (file) => {
  expect(readFileSync("src/app/globals.css", "utf8")).toContain(`--color-green: ${BRAND_MARK.accentColor};`);
  expect(readFileSync(file, "utf8")).toContain(`fill="${BRAND_MARK.accentColor}"`);
});

/** Relative luminance as defined by WCAG 2. */
function luminance(hex: string): number {
  const [red, green, blue] = [1, 3, 5].map((start) => {
    const channel = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

it.each(["green", "green-lift"])("navy text stays readable on the %s accent", (name) => {
  const theme = readFileSync("src/app/globals.css", "utf8");
  const colorOf = (token: string) => theme.match(new RegExp(`--color-${token}: (#[0-9a-f]{6});`))?.[1] ?? "";
  const contrast = (luminance(colorOf(name)) + 0.05) / (luminance(colorOf("navy")) + 0.05);
  expect(contrast).toBeGreaterThanOrEqual(4.5);
});
