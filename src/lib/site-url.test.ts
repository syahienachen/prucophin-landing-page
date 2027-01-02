import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
});

async function siteUrl() {
  vi.resetModules();
  return (await import("@/lib/site-url")).SITE_URL;
}

describe("SITE_URL", () => {
  it("falls back to the production origin", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    expect(await siteUrl()).toBe("https://prucophin.com");
  });

  it("drops trailing slashes from the configured origin", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", " https://staging.example.com// ");
    expect(await siteUrl()).toBe("https://staging.example.com");
  });
});
