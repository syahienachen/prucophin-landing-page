/*
  The site's own address, read from the environment so staging and preview
  builds point at their own domain instead of the production one.

  Read by name rather than by a computed key: Next.js inlines NEXT_PUBLIC_*
  only where it can see the literal.
*/
const RAW = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://prucophin.com";

export const SITE_URL = RAW.replace(/\/+$/, "");
