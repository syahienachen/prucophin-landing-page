import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { LOCALE_COOKIE } from "@/lib/locale";
import { LocaleProvider, useCookieLocale, useLocale } from "@/lib/locale-context";

function ShowLocale() {
  return <span>{useLocale()}</span>;
}

function ShowCookieLocale() {
  return <span>{useCookieLocale()}</span>;
}

function clearCookie() {
  document.cookie = `${LOCALE_COOKIE}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
}

afterEach(clearCookie);

describe("useLocale", () => {
  it("defaults to English without a provider", () => {
    render(<ShowLocale />);
    expect(screen.getByText("en")).toBeInTheDocument();
  });

  it("reads the provider's locale", () => {
    render(
      <LocaleProvider locale="id">
        <ShowLocale />
      </LocaleProvider>,
    );
    expect(screen.getByText("id")).toBeInTheDocument();
  });
});

describe("useCookieLocale", () => {
  it("reads a valid locale cookie", () => {
    document.cookie = `${LOCALE_COOKIE}=id; path=/`;
    render(<ShowCookieLocale />);
    expect(screen.getByText("id")).toBeInTheDocument();
  });

  it("ignores an unknown value", () => {
    document.cookie = `${LOCALE_COOKIE}=fr; path=/`;
    render(<ShowCookieLocale />);
    expect(screen.getByText("en")).toBeInTheDocument();
  });

  it("falls back to English without a cookie", () => {
    render(<ShowCookieLocale />);
    expect(screen.getByText("en")).toBeInTheDocument();
  });
});
