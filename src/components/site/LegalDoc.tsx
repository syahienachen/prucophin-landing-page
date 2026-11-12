import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { MovingPicture } from "@/components/ui/MovingPicture";
import { PageHead } from "@/components/ui/PageHead";
import { Picture } from "@/components/ui/Picture";
import { Section } from "@/components/ui/Board";
import { getLegalEntityCopy, type LegalPage } from "@/lib/content";
import { CONTACT_EMAIL, getLegalEntity, missingEntityFields } from "@/lib/entity";
import type { Locale } from "@/lib/locale";

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/*
  One place per legal page: a wide band at the head of the body. It is an
  open photograph of the city the company works in, never a picture of the
  document itself.
*/
const PLACES = [
  {
    src: "/images/Banner Think Wisely Build Meaningfully.png",
    alt: "Think Wisely. Build Meaningfully. — the PRUCOPHIN brand banner",
    width: 3552,
    height: 1184,
  },
  {
    src: "/images/Banner Think Wisely Build Meaningfully.png",
    alt: "Think Wisely. Build Meaningfully. — the PRUCOPHIN brand banner",
    width: 3552,
    height: 1184,
  },
];

export function LegalDoc({
  locale,
  page,
  index,
  other,
}: {
  locale: Locale;
  page: LegalPage;
  index: number;
  other: { label: string; href: string };
}) {
  const place = PLACES[index % PLACES.length];
  const entityCopy = getLegalEntityCopy(locale);
  const entity = getLegalEntity();
  const missing = missingEntityFields(entity);
  const entityRows: [string, string][] = [
    [entityCopy.fields.legalName, entity.legalName],
    [entityCopy.fields.entityForm, entity.entityForm],
    [entityCopy.fields.registeredAddress, entity.registeredAddress],
    [entityCopy.fields.registrationNumber, entity.registrationNumber],
    [entityCopy.fields.dataController, entity.dataController],
    [entityCopy.fields.effectiveDate, entity.effectiveDate],
    [entityCopy.fields.jurisdiction, entity.jurisdiction],
  ];

  return (
    <>
      <PageHead
        locale={locale}
        title={page.title}
        lead={page.intro}
        aside={
          /*
            The city the entity is registered in, not a picture of the
            document: the policy belongs to a company that works somewhere.
          */
          <div className="aspect-video w-full overflow-hidden rounded-lg bg-pure-black">
            <Image
              src="/images/The City We Build From.png"
              alt="Jakarta — the city PRUCOPHIN is registered in"
              width={2048}
              height={2048}
              className="h-full w-full object-cover"
            />
          </div>
        }
      />

      {/*
        The particulars get a band of their own, edge to edge: the label sits
        on the left margin, the value on the right one. A reader looking for
        the entity behind the policy finds it before they read a clause.
      */}
      <Section bleed>
        <div className="bg-graphite">
          <div className="mx-auto w-full max-w-[88rem] px-4">
            <Reveal>
              <div className="py-6 md:py-8">
                <h2 className="font-display text-title font-bold leading-snug text-soft-white">
                  {entityCopy.heading}
                </h2>
                <p className="mt-2 max-w-[68ch] text-body text-soft-white">
                  {entityCopy.intro}
                </p>
                <dl className="mt-4 flex flex-col gap-3">
                  {entityRows.map(([label, value]) => (
                    <div
                      key={label}
                      className="grid gap-1 md:grid-cols-12 md:gap-3"
                    >
                      <dt className="text-small text-silver md:col-span-7">
                        {label}
                      </dt>
                      <dd className="text-small text-soft-white md:col-span-5 md:text-right">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
                {missing.length > 0 ? (
                  <p className="mt-4 max-w-[52ch] text-caption text-silver">
                    {entityCopy.incompleteNotice}
                  </p>
                ) : null}
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-6 md:grid-cols-12 md:gap-2">
          <div className="md:col-span-3">
            <Reveal>
              <div className="rounded-lg bg-deep-black p-3">
                <p className="font-display text-title font-bold leading-snug text-soft-white">
                  {locale === "id" ? "Isi halaman ini" : "On this page"}
                </p>
                <p className="mt-1 text-caption text-silver">{page.updated}</p>
                <ul className="mt-3 flex flex-col gap-1">
                  {page.sections.map((section) => (
                    <li key={section.heading}>
                      <a
                        href={`#${slugify(section.heading)}`}
                        className="text-small text-silver transition-colors hover:text-innovation-orange"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-9">
            <Reveal>
              <div className="mb-2">
                <Picture
                  src={place.src}
                  alt={place.alt}
                  width={place.width}
                  height={place.height}
                  className="aspect-[3/1] w-full"
                  tileClassName="bg-pure-black"
                  grayscale={false}
                  fit="contain"
                />
              </div>
            </Reveal>

            <div className="flex flex-col gap-2">
              {page.sections.map((section, position) => (
                <Reveal key={section.heading} delay={(position % 3) * 80}>
                  <section
                    id={slugify(section.heading)}
                    className={`rounded-lg p-3 md:p-4 ${
                      position % 2 === 0 ? "bg-graphite" : "bg-deep-black"
                    }`}
                  >
                    <h2 className="font-display text-title font-bold leading-snug text-soft-white">
                      {section.heading}
                    </h2>
                    <div className="mt-3 flex flex-col gap-3">
                      {section.paragraphs.map((paragraph, order) => (
                        <Reveal key={paragraph} delay={(order % 3) * 60}>
                          <p className="max-w-[68ch] text-body text-soft-white">
                            {paragraph}
                          </p>
                        </Reveal>
                      ))}
                    </div>
                  </section>
                </Reveal>
              ))}
            </div>

            <Reveal delay={90}>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-innovation-orange p-3">
                <p className="max-w-[46ch] text-small text-pure-black">
                  {locale === "id"
                    ? "Ada yang belum jelas di halaman ini? Tanyakan langsung, dan kami akan menjawab dalam dua hari kerja."
                    : "Something on this page is unclear? Ask us directly, and we will answer within two working days."}
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center rounded-lg bg-pure-black px-3 py-2 text-small font-semibold text-soft-white transition-colors hover:bg-charcoal"
                >
                  {CONTACT_EMAIL}
                </a>
                <a
                  href={other.href}
                  className="text-small font-semibold text-pure-black underline underline-offset-4"
                >
                  {other.label}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section>
        <Reveal>
          <MovingPicture />
        </Reveal>
      </Section>
    </>
  );
}
