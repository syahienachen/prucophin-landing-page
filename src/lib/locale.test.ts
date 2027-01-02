import { describe, expect, it } from "vitest";
import { DEFAULT_LOCALE, LOCALES, isLocale, localeFromPathname } from "@/lib/locale";

describe("isLocale", () => {
  it("accepts every supported locale", () => {
    for (const locale of LOCALES) expect(isLocale(locale)).toBe(true);
  });

  it("rejects anything else", () => {
    expect(isLocale("fr")).toBe(false);
    expect(isLocale("")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
    expect(isLocale(42)).toBe(false);
  });

  it("defaults to English", () => {
    expect(DEFAULT_LOCALE).toBe("en");
  });
});

describe("localeFromPathname", () => {
  it("reads the first segment", () => {
    expect(localeFromPathname("/id/about")).toBe("id");
    expect(localeFromPathname("/en")).toBe("en");
  });

  it("returns null when the path carries no locale", () => {
    expect(localeFromPathname("/")).toBeNull();
    expect(localeFromPathname("/about")).toBeNull();
    expect(localeFromPathname("/idx/about")).toBeNull();
  });
});
