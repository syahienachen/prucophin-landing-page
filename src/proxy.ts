import { NextResponse, type NextRequest } from "next/server";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  isLocale,
  localeFromPathname,
} from "@/lib/locale";

/*
  The locale lives in a cookie, but the browser URL never shows it. Proxy
  reads the cookie and rewrites the request to the matching [locale] route,
  so the server renders the right language on the first paint and the address
  bar stays clean.

  Reading the cookie in the root layout instead would opt the whole app out
  of static prerendering under Cache Components, so the decision is made here.
*/
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (localeFromPathname(pathname)) {
    return NextResponse.next();
  }

  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale = isLocale(cookie) ? cookie : DEFAULT_LOCALE;

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;

  return NextResponse.rewrite(url);
}

export const config = {
  /*
    Everything the locale rewrite must not touch: the framework's own
    bundles, the crawler files, and every static asset. The last group is
    any path with a file extension — a rewrite would send it to a locale
    route that does not exist and answer 404.
  */
  matcher: [
    "/((?!_next|favicon\\.ico|robots\\.txt|sitemap\\.xml|images/|.*\\.[a-zA-Z0-9]+$).*)",
  ],
};
