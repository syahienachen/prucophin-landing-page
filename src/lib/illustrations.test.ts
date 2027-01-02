import { describe, expect, it } from "vitest";
import { getServices } from "@/lib/content";
import { SERVICE_ILLUSTRATIONS } from "@/lib/illustrations";

describe("SERVICE_ILLUSTRATIONS", () => {
  it("has an illustration for every service", () => {
    for (const service of getServices("en")) {
      expect(SERVICE_ILLUSTRATIONS[service.slug], service.slug).toBeDefined();
    }
  });

  it("points every illustration at an image with alt text", () => {
    for (const illustration of Object.values(SERVICE_ILLUSTRATIONS)) {
      expect(illustration.src).toMatch(/^\/images\/.+\.(png|jpe?g|webp|avif)$/);
      expect(illustration.alt.length).toBeGreaterThan(10);
    }
  });
});
