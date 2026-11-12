/*
  The legal entity behind the site, read from the environment so one build can
  be pointed at a staging entity and at production without a code change.

  A missing value shows as a dash, and the legal pages say so: a blank field
  in a privacy policy is worse than one that admits it is not finished.

  The variables are read by name, never by a computed key — Next.js inlines
  NEXT_PUBLIC_* only where it can see the literal.
*/
export const MISSING = "—";

/*
  The one address the site gives out. The legal pages, the footer, and both
  inquiry forms all read it, so a change of address is one variable, not a
  search across components.
*/
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "hello@prucophin.com";

export type LegalEntity = {
  legalName: string;
  entityForm: string;
  registeredAddress: string;
  registrationNumber: string;
  dataController: string;
  effectiveDate: string;
  jurisdiction: string;
};

function read(value: string | undefined, fallback: string = MISSING): string {
  return value?.trim() || fallback;
}

export function getLegalEntity(): LegalEntity {
  return {
    legalName: read(process.env.NEXT_PUBLIC_LEGAL_NAME),
    entityForm: read(process.env.NEXT_PUBLIC_LEGAL_ENTITY_FORM),
    registeredAddress: read(process.env.NEXT_PUBLIC_LEGAL_ADDRESS),
    registrationNumber: read(process.env.NEXT_PUBLIC_LEGAL_REGISTRATION),
    dataController: read(process.env.NEXT_PUBLIC_LEGAL_CONTROLLER, CONTACT_EMAIL),
    effectiveDate: read(process.env.NEXT_PUBLIC_LEGAL_EFFECTIVE_DATE),
    jurisdiction: read(process.env.NEXT_PUBLIC_LEGAL_JURISDICTION),
  };
}

export function missingEntityFields(entity: LegalEntity): string[] {
  return Object.entries(entity)
    .filter(([, value]) => value === MISSING)
    .map(([key]) => key);
}
