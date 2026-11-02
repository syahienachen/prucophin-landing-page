import { IndustriesDeck } from "@/components/home/IndustriesDeck";
import { Section } from "@/components/ui/Board";
import { getIndustries, getSiteContent } from "@/lib/content";
import type { Locale } from "@/lib/locale";

export function Industries({ locale }: { locale: Locale }) {
  const { headings } = getSiteContent(locale);
  const industries = getIndustries(locale);

  return (
    <Section>
      {/* The pinned deck is a desktop composition; a phone and a tablet get the
          same industries as bands that run to the edges of the screen. */}
      <div className="lg:hidden">
        <h2 className="font-display text-headline font-extrabold leading-tight text-soft-white">
          {headings.industries}
        </h2>
        <div className="mt-6 -mx-4 flex flex-col gap-2">
          {industries.map((industry, index) => (
            <div
              key={industry.name}
              className={`grid gap-2 p-4 md:grid-cols-12 md:gap-8 ${
                index % 2 === 0 ? "bg-deep-black" : "bg-graphite"
              }`}
            >
              <h3 className="font-display text-title font-bold text-soft-white md:col-span-5">
                {industry.name}
              </h3>
              <p className="text-small text-soft-white md:col-start-7 md:col-span-6">
                {industry.note}
              </p>
            </div>
          ))}
        </div>
      </div>

      <IndustriesDeck
        cards={industries}
        heading={headings.industries}
        countLabel={locale === "id" ? "sektor" : "sectors"}
        listLabel={locale === "id" ? "Lihat seluruh karya" : "See all work"}
        listHref="/works"
      />
    </Section>
  );
}
