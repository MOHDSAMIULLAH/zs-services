import { siteConfig } from "./site.ts";

/** A value is a placeholder while it is empty or still wrapped in square brackets. */
export function isConfigured(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length > 0 && !/^\[.*\]$/.test(trimmed);
}

const LOCAL_URL = "http://localhost:3000";

/** Absolute base URL for canonicals, the sitemap and structured data. */
export function getSiteUrl(): string {
  return isConfigured(siteConfig.url) ? siteConfig.url.replace(/\/+$/, "") : LOCAL_URL;
}

export function formatAddress(): string {
  const { street, locality, region, postalCode } = siteConfig.address;
  if (!isConfigured(street)) return street;
  return [street, locality, `${region} ${postalCode}`].join(", ");
}

export function isAddressConfigured(): boolean {
  return Object.values(siteConfig.address).every(isConfigured);
}
