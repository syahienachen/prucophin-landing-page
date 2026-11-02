import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Board";
import { getSiteContent } from "@/lib/content";
import type { Locale } from "@/lib/locale";

/**
 * The value proposition on tiles: the position takes the accent and the full
 * width, three pillars of unequal width carry the reasons, and the numbers
 * share one band instead of sitting in four identical boxes.
 */
export function Trust({ locale }: { locale: Locale }) {
  const { trust } = getSiteContent(locale);

  return (
    <Section>
      <div className="board">
        <Reveal className="col-span-12">
          <div className="flex flex-col gap-6 rounded-lg bg-innovation-orange p-3 md:flex-row md:items-end md:justify-between md:gap-8">
            <h2 className="font-display text-headline font-extrabold leading-tight text-pure-black md:w-1/2">
              {trust.title}
            </h2>
            <p className="max-w-[52ch] text-body text-pure-black md:w-1/2">
              {trust.description}
            </p>
          </div>
        </Reveal>

        {trust.pillars.map((pillar, index) => (
          <Reveal
            key={pillar.title}
            delay={index * 70}
            className={`col-span-12 ${
              // On a tablet the pillars pair up and the third runs the full
              // width: three narrow columns cannot hold "Human-Centered".
              ["md:col-span-7 lg:col-span-5", "md:col-span-5 lg:col-span-4", "md:col-span-12 lg:col-span-3"][index % 3]
            }`}
          >
            <div className="flex h-full flex-col gap-4 rounded-lg bg-deep-black p-3">
              <h3 className="font-display text-title font-bold leading-snug text-soft-white">
                {pillar.title}
              </h3>
              <p className="text-small text-soft-white">{pillar.description}</p>
            </div>
          </Reveal>
        ))}

        <Reveal className="col-span-12">
          <div className="grid gap-4 rounded-lg bg-graphite p-3 sm:grid-cols-2 md:grid-cols-4">
            {trust.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-2">
                <p className="font-display text-headline font-extrabold leading-none text-innovation-orange">
                  {stat.value}
                </p>
                <p className="text-small text-soft-white">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
