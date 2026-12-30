import { getSiteUrl, isAddressConfigured, isConfigured } from "@/config/placeholders";
import { serviceLocations, siteConfig } from "@/config/site";
import type { Service } from "@/content/services";
import { servicePath } from "@/content/services";

export type JsonLd = Readonly<Record<string, unknown>>;

const areaServed = [
  { "@type": "Country", name: "India" },
  ...serviceLocations.map(({ name }) => ({ "@type": "City", name })),
];

function businessId(): string {
  return `${getSiteUrl()}/#business`;
}

/** Published only when every detail is real. Search engines must never index placeholder facts. */
export function localBusinessJsonLd(): JsonLd | null {
  const { name, phone, email, address, url, socialLinks } = siteConfig;
  if (![name, phone, email, url].every(isConfigured) || !isAddressConfigured()) return null;
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": businessId(),
    name,
    telephone: phone,
    email,
    url: getSiteUrl(),
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.locality,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: "IN",
    },
    areaServed,
    ...(socialLinks.length > 0 ? { sameAs: socialLinks.map(({ url: link }) => link) } : {}),
  };
}

export function serviceJsonLd(service: Service): JsonLd | null {
  if (!isConfigured(siteConfig.name)) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.summary,
    url: `${getSiteUrl()}${servicePath(service.id)}`,
    areaServed,
    provider: { "@type": "GeneralContractor", "@id": businessId(), name: siteConfig.name },
  };
}

export type Breadcrumb = { readonly label: string; readonly href: string };

export function breadcrumbJsonLd(trail: readonly Breadcrumb[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ label, href }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: label,
      item: `${getSiteUrl()}${href}`,
    })),
  };
}
