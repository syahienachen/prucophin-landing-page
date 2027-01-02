import { describe, expect, it } from "vitest";
import {
  getEngagementModels,
  getErrorCopy,
  getFaq,
  getIndustries,
  getInsights,
  getLegal,
  getLegalEntityCopy,
  getService,
  getServices,
  getSiteContent,
  getTestimonials,
  getWorks,
} from "@/lib/content";
import { CONTACT_EMAIL } from "@/lib/entity";
import { LOCALES } from "@/lib/locale";

const lists = {
  services: getServices,
  engagementModels: getEngagementModels,
  faq: getFaq,
  industries: getIndustries,
  insights: getInsights,
  testimonials: getTestimonials,
  works: getWorks,
};

describe("content", () => {
  it.each(Object.entries(lists))("%s has the same number of items in both languages", (_, get) => {
    const en = get("en");
    expect(en.length).toBeGreaterThan(0);
    expect(get("id")).toHaveLength(en.length);
  });

  it("returns different copy for each language", () => {
    expect(getFaq("id")).not.toEqual(getFaq("en"));
  });

  it.each(LOCALES)("fills the contact email into the site copy (%s)", (locale) => {
    const site = getSiteContent(locale);
    expect(site.contact.direct.email).toBe(CONTACT_EMAIL);
  });

  it("finds a service by slug in either language", () => {
    const [first] = getServices("en");
    expect(getService(first.slug, "en")).toEqual(first);
    expect(getService(first.slug, "id")?.slug).toBe(first.slug);
    expect(getService("does-not-exist", "en")).toBeUndefined();
  });

  it("uses the same service slugs in both languages", () => {
    const slugs = (locale: "en" | "id") => getServices(locale).map((s) => s.slug);
    expect(slugs("id")).toEqual(slugs("en"));
  });

  it.each(LOCALES)("has legal and error copy (%s)", (locale) => {
    expect(getLegal("privacy", locale)).toBeTruthy();
    expect(getLegal("terms", locale)).toBeTruthy();
    expect(getLegal("privacy", locale)).not.toEqual(getLegal("terms", locale));
    expect(getLegalEntityCopy(locale)).toBeTruthy();
    expect(getErrorCopy(locale)).toBeTruthy();
  });
});
