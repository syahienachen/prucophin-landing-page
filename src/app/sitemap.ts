import type { MetadataRoute } from "next";
import { getServices } from "@/lib/content";
import { SITE_URL as BASE } from "@/lib/site-url";

/*
  The site is bilingual, and both languages are reachable at a clean path
  (/about) as well as at a prefixed one (/id/about). The clean path is what
  a visitor sees; the prefixed one is the version the search engines and the
  language switcher point at.
*/
const PATHS = [
  "",
  "/about",
  "/services",
  "/works",
  "/insights",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const servicePaths = getServices("en").map((service) => `/services/${service.slug}`);
  const all = [...PATHS, ...servicePaths];

  return all.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "" ? 1 : path === "/services" ? 0.8 : 0.6,
    alternates: {
      languages: {
        en: `${BASE}/en${path}`,
        id: `${BASE}/id${path}`,
      },
    },
  }));
}
