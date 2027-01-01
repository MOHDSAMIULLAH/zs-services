import type { Metadata } from "next";
import { isConfigured } from "@/config/placeholders";
import { siteConfig } from "@/config/site";

export const SHARE_IMAGE_TEXT = "Fire protection systems and maintenance across Delhi NCR and pan-India";

type PageMetadataInput = {
  readonly title: string;
  readonly description: string;
  /** Path starting with "/". Becomes the canonical URL. */
  readonly path: string;
};

/** The brand joins page titles once the real name is set, so placeholders never reach search results. */
function withBrand(title: string): string {
  return isConfigured(siteConfig.name) ? `${title} | ${siteConfig.name}` : title;
}

export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const fullTitle = withBrand(title);
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      type: "website",
      locale: "en_IN",
      // A page-level openGraph object replaces the inherited one, so the shared image is named here.
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SHARE_IMAGE_TEXT }],
      ...(isConfigured(siteConfig.name) ? { siteName: siteConfig.name } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/opengraph-image"] },
  };
}
