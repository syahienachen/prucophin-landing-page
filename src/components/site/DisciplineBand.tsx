import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Board";
import { getServices } from "@/lib/content";
import { SERVICE_ILLUSTRATIONS } from "@/lib/illustrations";
import type { Locale } from "@/lib/locale";

export function DisciplineBand({
  locale,
  heading,
  intro,
}: {
  locale: Locale;
  heading: string;
  intro: string;
}) {
  const services = getServices(locale);

  return (
    <Section>
      <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-end md:justify-between md:gap-8">
        <h2 className="font-display text-title font-extrabold leading-tight text-soft-white md:text-headline">
          {heading}
        </h2>
        <p className="max-w-[46ch] text-small text-silver md:text-right">{intro}</p>
      </div>

      <div className="board">
        {services.map((service, index) => {
          const illustration = SERVICE_ILLUSTRATIONS[service.slug];

          return (
            <Reveal
              key={service.slug}
              delay={index * 60}
              className="col-span-6 md:col-span-4 lg:col-span-2"
            >
              <Link
                href={`/services/${service.slug}`}
                style={{ animationDelay: `${index * 60}ms` }}
                className="tile-set flex h-full flex-col gap-2 rounded-lg bg-deep-black p-3 transition-colors hover:bg-graphite"
              >
                {illustration ? (
                  <span className="block aspect-square overflow-hidden rounded-lg bg-graphite">
                    <Image
                      src={illustration.src}
                      alt={illustration.alt}
                      width={illustration.width}
                      height={illustration.height}
                      className="h-full w-full object-cover"
                    />
                  </span>
                ) : null}
                <span className="font-display text-small font-bold leading-tight text-soft-white">
                  {service.name}
                </span>
                <span className="text-small text-silver">{service.short}</span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
