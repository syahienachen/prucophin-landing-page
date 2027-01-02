import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { LOCALE_COOKIE } from "@/lib/locale";
import { config, proxy } from "@/proxy";

function request(path: string, cookie?: string) {
  const headers = cookie ? { cookie: `${LOCALE_COOKIE}=${cookie}` } : undefined;
  return new NextRequest(new URL(path, "https://prucophin.com"), { headers });
}

function rewrittenTo(response: Response) {
  const target = response.headers.get("x-middleware-rewrite");
  return target ? new URL(target).pathname : null;
}

describe("proxy", () => {
  it("leaves a path that already carries a locale alone", () => {
    const response = proxy(request("/id/about"));
    expect(rewrittenTo(response)).toBeNull();
    expect(response.headers.get("x-middleware-next")).toBe("1");
  });

  it("rewrites the home page to the default locale", () => {
    expect(rewrittenTo(proxy(request("/")))).toBe("/en");
  });

  it("rewrites a clean path to the cookie's locale", () => {
    expect(rewrittenTo(proxy(request("/about", "id")))).toBe("/id/about");
  });

  it("ignores an unknown cookie value", () => {
    expect(rewrittenTo(proxy(request("/about", "fr")))).toBe("/en/about");
  });
});

describe("proxy matcher", () => {
  const matcher = new RegExp(`^${config.matcher[0]}$`);

  it.each(["/", "/about", "/services/web-development"])("runs on %s", (path) => {
    expect(matcher.test(path)).toBe(true);
  });

  it.each(["/_next/static/chunk.js", "/robots.txt", "/sitemap.xml", "/images/a.png", "/logo.svg"])(
    "skips %s",
    (path) => {
      expect(matcher.test(path)).toBe(false);
    },
  );
});
