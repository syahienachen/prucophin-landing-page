import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { getServices } from "@/lib/content";
import { SITE_URL } from "@/lib/site-url";

describe("sitemap", () => {
  const entries = sitemap();

  it("lists the home page first, with top priority", () => {
    expect(entries[0].url).toBe(SITE_URL);
    expect(entries[0].priority).toBe(1);
    expect(entries[0].changeFrequency).toBe("weekly");
  });

  it("lists every service page", () => {
    for (const service of getServices("en")) {
      expect(entries.some((e) => e.url === `${SITE_URL}/services/${service.slug}`)).toBe(true);
    }
  });

  it("gives the services index a higher priority than other pages", () => {
    expect(entries.find((e) => e.url === `${SITE_URL}/services`)?.priority).toBe(0.8);
    expect(entries.find((e) => e.url === `${SITE_URL}/about`)?.priority).toBe(0.6);
  });

  it("links both language versions of each page", () => {
    const about = entries.find((e) => e.url === `${SITE_URL}/about`);
    expect(about?.alternates?.languages).toEqual({
      en: `${SITE_URL}/en/about`,
      id: `${SITE_URL}/id/about`,
    });
  });
});

describe("robots", () => {
  it("allows everything and points at the sitemap", () => {
    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/" },
      sitemap: `${SITE_URL}/sitemap.xml`,
    });
  });
});
