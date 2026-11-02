import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Board";
import { getSiteContent, type SiteContent } from "@/lib/content";
import type { Locale } from "@/lib/locale";

/*
  The blueprint for this section is a grid of team portraits. PRUCOPHIN has no
  published team photography, and inventing faces would put words in the
  mouths of people who do not exist, so the same grid carries the four
  letter-pairs of the name instead: four colour blocks, each one the word it
  stands for.
*/
const TINTS = [
  "bg-innovation-orange text-pure-black",
  "bg-flame-red text-pure-black",
  "bg-deep-red text-soft-white",
  "bg-soft-white text-pure-black",
];

export function AboutTiles({ items }: { items: SiteContent["about"]["philosophy"] }) {
  return (
    /*
      The four tiles only take four columns once a column is wide enough to
      hold the word inside it ("Berkelanjutan" is wider than a tile at 768px),
      so tablet width keeps them two by two.
    */
    <div className="mt-8 grid gap-2 md:mt-10 md:grid-cols-2 md:gap-2 lg:grid-cols-4">
      {items.map((item, index) => (
        <Reveal key={item.pair} delay={index * 80} className="place">
          <div
            className={`flex min-h-[150px] flex-col justify-between gap-3 rounded-lg p-3 lg:aspect-square lg:min-h-0 ${TINTS[index % TINTS.length]}`}
          >
            <p className="font-display text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-none tracking-tight opacity-80">
              {item.pair}
            </p>
            <div>
              <h3 className="break-words font-display text-[1.375rem] font-bold leading-snug md:text-[1.5rem] xl:text-title">
                {item.word}
              </h3>
              <p className="mt-2 text-small">{item.note}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function About({ locale }: { locale: Locale }) {
  const { about } = getSiteContent(locale);

  return (
    <Section>
      <div className="max-w-[52ch]">
        <h2 className="font-display text-headline font-extrabold leading-tight text-soft-white">
          {about.heading}
        </h2>
        <p className="mt-4 text-body text-soft-white">{about.intro}</p>
      </div>

      <AboutTiles items={about.philosophy} />
    </Section>
  );
}
