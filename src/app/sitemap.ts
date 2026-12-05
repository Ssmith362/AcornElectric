import type { MetadataRoute } from "next";
import { areas } from "@/content/areas";
import { services } from "@/content/services";
import { lastModified } from "@/content/last-modified";
import { absoluteUrl } from "@/lib/seo";

/**
 * Only pages meant to rank. Unconfirmed services/areas build for review but
 * are noindex and left out until Acorn confirms them. /privacy is noindex.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  // Google ignores changeFrequency and priority, so only url and a real lastModified are sent.
  const page = (path: string, modified: string): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    lastModified: modified,
  });
  return [
    page("/", lastModified.home),
    page("/services", lastModified.servicesIndex),
    ...services.filter((s) => s.confirmed).map((s) => page(`/services/${s.slug}`, lastModified.servicePages)),
    page("/areas", lastModified.areasIndex),
    ...areas.filter((a) => a.confirmed).map((a) => page(`/areas/${a.slug}`, lastModified.areaPages)),
    page("/careers", lastModified.careers),
    page("/contact", lastModified.contact),
  ];
}
