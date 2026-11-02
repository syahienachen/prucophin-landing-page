import { Reveal } from "@/components/motion/Reveal";
import { MovingPicture } from "@/components/ui/MovingPicture";
import { PageHead } from "@/components/ui/PageHead";
import { Picture } from "@/components/ui/Picture";
import { Section } from "@/components/ui/Board";
import type { LegalPage } from "@/lib/content";
import type { Locale } from "@/lib/locale";

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/*
  Two places, one per legal page: a picture for the head of the page and a
  wide band for the body. Both are open photographs of the city the company
  works in, never a picture of the document itself.
*/
const PLACES = [
  {
    aside: {
      src: "/images/jakarta-panorama.jpg",
      alt: "The skyline of central Jakarta with Monas and the park around Merdeka Square",
      width: 1920,
      height: 939,
    },
    band: {
      src: "/images/tanjung-priok-container-terminal-2006.jpg",
      alt: "Container cranes standing over the Tanjung Priok container terminal in Jakarta",
      width: 1920,
      height: 1281,
    }
  },
  {
    aside: {
      src: "/images/jakarta-skyline-at-night-business-district-area.jpg",
      alt: "The business district of Jakarta lit up at night, seen from Kuningan",
      width: 1920,
      height: 592,
    },
    band: {
      src: "/images/bandung-jakarta-container-train-in-early-2000s.jpg",
      alt: "A container train running the line between Bandung and Jakarta",
      width: 1920,
      height: 1515,
    },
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

  return (
    <>
      <PageHead
        locale={locale}
        title={page.title}
        lead={page.intro}
        aside={
          <Picture
            src={place.aside.src}
            alt={place.aside.alt}
            width={place.aside.width}
            height={place.aside.height}
            className="h-[240px] md:h-[360px]"
          />
        }
      />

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
                  src={place.band.src}
                  alt={place.band.alt}
                  width={place.band.width}
                  height={place.band.height}
                  className="h-[180px] md:h-[280px]"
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
                  href="mailto:hello@prucophin.com"
                  className="inline-flex items-center rounded-lg bg-pure-black px-3 py-2 text-small font-semibold text-soft-white transition-colors hover:bg-charcoal"
                >
                  hello@prucophin.com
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
