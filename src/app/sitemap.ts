import type { MetadataRoute } from "next";
import { legalNavigation, mainNavigation } from "@/config/navigation";
import { getSiteUrl } from "@/config/placeholders";
import { servicePath, services } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...mainNavigation.map(({ href }) => href),
    ...services.map(({ id }) => servicePath(id)),
    ...legalNavigation.map(({ href }) => href),
  ];
  return paths.map((path) => ({ url: `${getSiteUrl()}${path === "/" ? "" : path}` }));
}
