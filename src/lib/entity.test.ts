import { afterEach, describe, expect, it, vi } from "vitest";

async function load() {
  vi.resetModules();
  return import("@/lib/entity");
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("CONTACT_EMAIL", () => {
  it("falls back to the placeholder address when unset", async () => {
    vi.stubEnv("NEXT_PUBLIC_CONTACT_EMAIL", "");
    const { CONTACT_EMAIL } = await load();
    expect(CONTACT_EMAIL).toBe("hello@prucophin.com");
  });

  it("uses the configured address, trimmed", async () => {
    vi.stubEnv("NEXT_PUBLIC_CONTACT_EMAIL", "  team@example.com ");
    const { CONTACT_EMAIL } = await load();
    expect(CONTACT_EMAIL).toBe("team@example.com");
  });
});

describe("getLegalEntity", () => {
  it("shows a dash for every missing field, and the contact email as controller", async () => {
    vi.stubEnv("NEXT_PUBLIC_CONTACT_EMAIL", "team@example.com");
    const { getLegalEntity, missingEntityFields, MISSING } = await load();
    const entity = getLegalEntity();

    expect(entity.legalName).toBe(MISSING);
    expect(entity.dataController).toBe("team@example.com");
    expect(missingEntityFields(entity)).toEqual([
      "legalName",
      "entityForm",
      "registeredAddress",
      "registrationNumber",
      "effectiveDate",
      "jurisdiction",
    ]);
  });

  it("reads every field from the environment", async () => {
    vi.stubEnv("NEXT_PUBLIC_LEGAL_NAME", "Example Co");
    vi.stubEnv("NEXT_PUBLIC_LEGAL_ENTITY_FORM", "PT");
    vi.stubEnv("NEXT_PUBLIC_LEGAL_ADDRESS", "Jakarta");
    vi.stubEnv("NEXT_PUBLIC_LEGAL_REGISTRATION", "123");
    vi.stubEnv("NEXT_PUBLIC_LEGAL_CONTROLLER", "privacy@example.com");
    vi.stubEnv("NEXT_PUBLIC_LEGAL_EFFECTIVE_DATE", "2027-01-01");
    vi.stubEnv("NEXT_PUBLIC_LEGAL_JURISDICTION", "Indonesia");
    const { getLegalEntity, missingEntityFields } = await load();
    const entity = getLegalEntity();

    expect(entity).toEqual({
      legalName: "Example Co",
      entityForm: "PT",
      registeredAddress: "Jakarta",
      registrationNumber: "123",
      dataController: "privacy@example.com",
      effectiveDate: "2027-01-01",
      jurisdiction: "Indonesia",
    });
    expect(missingEntityFields(entity)).toEqual([]);
  });
});
