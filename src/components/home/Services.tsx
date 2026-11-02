import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Board";
import { getServices, getSiteContent } from "@/lib/content";
import type { Locale } from "@/lib/locale";

/**
 * A mosaic of unlike tiles: the heading, a photograph, and the six services
 * in four sizes. No two neighbours hold the same kind of thing. On a tablet
 * the mosaic becomes six full-width rows, because three narrow columns cannot
 * hold a service name in two lines.
 */
export function Services({ locale }: { locale: Locale }) {
  const { headings } = getSiteContent(locale);
  const services = getServices(locale);

  const tabletPositions = [
    "md:col-start-1 md:row-start-6 md:col-span-12",
    "md:col-start-1 md:row-start-7 md:col-span-12",
    "md:col-start-1 md:row-start-8 md:col-span-12",
    "md:col-start-1 md:row-start-9 md:col-span-12",
    "md:col-start-1 md:row-start-10 md:col-span-12",
    "md:col-start-1 md:row-start-11 md:col-span-12",
  ];

  const desktopPositions = [
    "lg:col-start-7 lg:row-start-4 lg:col-span-3 lg:row-span-2",
    "lg:col-start-10 lg:row-start-4 lg:col-span-3 lg:row-span-2",
    "lg:col-start-1 lg:row-start-6 lg:col-span-3 lg:row-span-3",
    "lg:col-start-4 lg:row-start-6 lg:col-span-3 lg:row-span-3",
    "lg:col-start-7 lg:row-start-6 lg:col-span-3 lg:row-span-3",
    "lg:col-start-10 lg:row-start-6 lg:col-span-3 lg:row-span-3",
  ];

  return (
    <Section>
      <div className="board md:auto-rows-[96px]">
        <Reveal className="col-span-12 md:col-start-1 md:row-start-1 md:col-span-6 md:row-span-5">
          <div className="flex h-full flex-col justify-between rounded-lg bg-charcoal p-3">
            <h2 className="font-display text-headline font-extrabold leading-tight text-soft-white">
              {headings.services}
            </h2>
            <p className="mt-6 max-w-[46ch] text-small text-soft-white">
              {locale === "id"
                ? "Enam bidang yang saling menopang, dikerjakan oleh satu mitra, dari strategi sampai pemeliharaan."
                : "Six disciplines that reinforce each other, delivered by one partner, from strategy through to maintenance."}
            </p>
          </div>
        </Reveal>

        <Reveal
          delay={70}
          className="col-span-12 md:col-start-7 md:row-start-1 md:col-span-6 md:row-span-5 lg:row-span-3"
        >
          <div className="h-full overflow-hidden rounded-lg bg-pure-black">
            <Image
              src="/images/Visual Layanan Monokrom.png"
              alt="The PRUCOPHIN wordmark drawn in orange strokes beside the words Visual Layanan"
              width={2240}
              height={1792}
              className="h-full w-full object-contain"
            />
          </div>
        </Reveal>

        {services.map((service, index) => (
          <Reveal
            key={service.slug}
            delay={(index % 4) * 70}
            className={`col-span-12 ${tabletPositions[index]} ${desktopPositions[index]}`}
          >
            <Link
              href={`/services/${service.slug}`}
              className="group flex h-full flex-col justify-between rounded-lg bg-deep-black p-3 transition-colors hover:bg-graphite md:grid md:grid-cols-12 md:gap-4 lg:flex lg:flex-col lg:gap-0"
            >
              <h3 className="font-display text-title font-bold leading-snug text-soft-white md:col-span-5">
                {service.name}
              </h3>
              <p className="text-small text-soft-white md:col-start-7 md:col-span-6 lg:mt-4">
                {service.short}
              </p>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
