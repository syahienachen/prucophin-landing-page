import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Board";
import { getSiteContent, getServices, getWorks } from "@/lib/content";
import type { Locale } from "@/lib/locale";

const HIGHLIGHTS = [
  "bg-innovation-orange text-pure-black",
  "bg-flame-red text-pure-black",
  "bg-deep-red text-soft-white",
  "bg-soft-white text-pure-black",
];

/**
 * The works read as a shelf of spines: every project set on its own block,
 * reading top to bottom, with its discipline on a flat highlighter block.
 * The spines are cut to different widths, the way books on a shelf are. A
 * phone gets the same six projects as a list.
 */
export function Works({ locale }: { locale: Locale }) {
  const { headings } = getSiteContent(locale);
  const works = getWorks(locale);
  const services = getServices(locale);

  const disciplineOf = (slug: string, fallback: string) =>
    services.find((service) => service.slug === slug)?.name ?? fallback;

  return (
    <Section>
      <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
        <h2 className="font-display text-title font-bold text-soft-white">
          {headings.works}
        </h2>
        <p className="max-w-[52ch] text-small text-soft-white">
          {locale === "id"
            ? "Enam engagement terakhir, dari platform commerce hingga migrasi cloud."
            : "Six recent engagements, from a commerce platform to a cloud migration."}
        </p>
      </div>

      {/* Phone: the shelf lies flat, each band running to the edges */}
      <div className="mt-8 -mx-4 flex flex-col gap-2 md:hidden">
        {works.map((work, index) => (
          <Link
            key={work.slug}
            href="/works"
            className="flex flex-col gap-3 rounded-lg bg-deep-black p-3"
          >
            <span className="font-display text-title font-bold leading-snug text-soft-white">
              {work.title}
            </span>
            <span className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`rounded-lg px-2 py-1 text-small font-semibold ${HIGHLIGHTS[index % HIGHLIGHTS.length]}`}
              >
                {disciplineOf(work.services[0], work.services[0])}
              </span>
              <span className="text-small text-soft-white">
                {work.sector} · {work.year}
              </span>
            </span>
          </Link>
        ))}
      </div>

      {/* Desktop: the shelf of spines */}
      <Reveal className="mt-8 hidden md:block">
        <div className="flex gap-2">
          {works.map((work, index) => {
            const discipline = disciplineOf(work.services[0], work.services[0]);

            return (
              <Link
                key={work.slug}
                href="/works"
                style={{ flexGrow: work.title.length }}
                className="group relative flex h-[540px] min-w-0 overflow-hidden rounded-lg bg-deep-black transition-colors hover:bg-graphite"
              >
                <div className="flex h-full w-full flex-col items-start gap-3 overflow-hidden p-3 [writing-mode:vertical-rl]">
                  <span className="font-display text-title font-bold leading-tight text-soft-white transition-colors group-hover:text-pure-black">
                    {work.title}
                  </span>
                  <span
                    className={`rounded-lg px-2 py-1 text-caption font-semibold ${HIGHLIGHTS[index % HIGHLIGHTS.length]}`}
                  >
                    {discipline}
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-pure-black p-2 text-caption text-soft-white transition-colors group-hover:bg-soft-white group-hover:text-pure-black">
                  <span>{work.sector}</span>
                  <span>{work.year}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}
