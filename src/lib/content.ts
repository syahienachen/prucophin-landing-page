import engagementModelsJson from "../../content/engagement-models.json";
import errorsJson from "../../content/errors.json";
import faqJson from "../../content/faq.json";
import industriesJson from "../../content/industries.json";
import insightsJson from "../../content/insights.json";
import legalJson from "../../content/legal.json";
import servicesJson from "../../content/services.json";
import siteJson from "../../content/site.json";
import testimonialsJson from "../../content/testimonials.json";
import worksJson from "../../content/works.json";
import { CONTACT_EMAIL } from "@/lib/entity";
import type { Locale } from "@/lib/locale";

/*
  Content lives as JSON under content/ so copy can be edited without touching
  components. Types are inferred from the English block and reused for the
  Indonesian one: both blocks must keep the same shape.
*/

export type SiteContent = typeof siteJson.en;
export type Service = (typeof servicesJson.en)[number];
export type EngagementModel = (typeof engagementModelsJson.en)[number];
export type FaqItem = (typeof faqJson.en)[number];
export type Testimonial = (typeof testimonialsJson.en)[number];
export type Work = (typeof worksJson.en)[number];
export type Industry = (typeof industriesJson.en)[number];
export type Insight = (typeof insightsJson.en)[number];
export type LegalPage = (typeof legalJson.en)["privacy"] | (typeof legalJson.en)["terms"];
export type LegalEntityCopy = (typeof legalJson.en)["entity"];
export type ErrorCopy = typeof errorsJson.en;

function pick<T>(en: T, id: T, locale: Locale): T {
  return locale === "id" ? id : en;
}

export function getSiteContent(locale: Locale): SiteContent {
  const site = pick(siteJson.en, siteJson.id, locale);
  return {
    ...site,
    contact: {
      ...site.contact,
      direct: {
        ...site.contact.direct,
        email: site.contact.direct.email.replace("{email}", CONTACT_EMAIL),
      },
    },
  };
}

export function getServices(locale: Locale): Service[] {
  return pick(servicesJson.en, servicesJson.id, locale);
}

export function getService(slug: string, locale: Locale): Service | undefined {
  return getServices(locale).find((service) => service.slug === slug);
}

export function getEngagementModels(locale: Locale): EngagementModel[] {
  return pick(engagementModelsJson.en, engagementModelsJson.id, locale);
}

export function getFaq(locale: Locale): FaqItem[] {
  return pick(faqJson.en, faqJson.id, locale);
}

export function getTestimonials(locale: Locale): Testimonial[] {
  return pick(testimonialsJson.en, testimonialsJson.id, locale);
}

export function getWorks(locale: Locale): Work[] {
  return pick(worksJson.en, worksJson.id, locale);
}

export function getIndustries(locale: Locale): Industry[] {
  return pick(industriesJson.en, industriesJson.id, locale);
}

export function getInsights(locale: Locale): Insight[] {
  return pick(insightsJson.en, insightsJson.id, locale);
}

export function getLegal(
  page: "privacy" | "terms",
  locale: Locale,
): LegalPage {
  return pick(legalJson.en, legalJson.id, locale)[page];
}

export function getLegalEntityCopy(locale: Locale): LegalEntityCopy {
  return pick(legalJson.en.entity, legalJson.id.entity, locale);
}

export function getErrorCopy(locale: Locale): ErrorCopy {
  return pick(errorsJson.en, errorsJson.id, locale);
}
