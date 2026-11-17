import Link from "next/link";
import { HeroPreload } from "@/components/home/HeroPreload";
import { LazyVideo } from "@/components/ui/LazyVideo";
import { MovingPicture } from "@/components/ui/MovingPicture";
import { getSiteContent } from "@/lib/content";
import type { Locale } from "@/lib/locale";

/**
 * The first screen is a two-by-two board: the name, two pictures of the city
 * the work happens in, and the two statements. On a phone the picture comes
 * second, so the first screen holds the name, the city and the action without
 * scrolling. On a tablet
 * the board is placed by hand, because the statements need a wider measure
 * than three columns of the desktop grid would give them.
 */
export function Hero({ locale }: { locale: Locale }) {
  const { hero, brand } = getSiteContent(locale);

  return (
    <section className="pt-2 md:pt-2 lg:flex lg:min-h-[calc(100svh-5rem)] lg:flex-col">
      <HeroPreload />
      <div className="mx-auto w-full max-w-[88rem] px-4 lg:flex lg:flex-1 lg:flex-col">
        <div className="board lg:flex-1 lg:grid-rows-[1.25fr_1fr]">
        {/* Name */}
        <div className="order-1 col-span-12 flex h-[20vh] min-h-[150px] flex-col justify-between rounded-lg bg-pure-black p-2 md:p-3 md:col-start-1 md:row-start-1 md:col-span-7 md:h-[34vh] lg:col-start-auto lg:row-start-auto lg:col-span-6 lg:h-auto">
          <h1 className="font-display text-[clamp(2.75rem,11.5vw,3.25rem)] font-extrabold leading-none tracking-tight text-soft-white md:text-[clamp(3.25rem,6.6vw,6rem)]">
            {brand.name}
          </h1>
          <p className="max-w-[42ch] text-body text-soft-white">
            {locale === "id"
              ? "Mitra teknologi kreatif dan solusi IT untuk tim yang butuh perangkat lunak yang benar-benar jalan."
              : "A creative technology and IT solutions partner for teams that need software built to last."}
          </p>
        </div>

        {/* Picture one */}
        <div className="media-in relative order-2 col-span-12 aspect-square overflow-hidden rounded-lg bg-pure-black md:order-2 md:col-start-8 md:row-start-1 md:col-span-5 md:aspect-auto md:h-[34vh] lg:col-start-auto lg:row-start-auto lg:col-span-6 lg:h-auto">
          <LazyVideo
            src="/images/Animasi loop hero.mp4"
            type="video/mp4"
            poster="/images/hero-poster.webp"
            still={{
              src: "/images/dari-tantangan-menjadi-solusi.webp",
              alt: "Dari Tantangan Menjadi Solusi — from challenge to solution",
              width: 1600,
              height: 1430,
            }}
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 42vw, 50vw"
            preloadStill
            immediate
            videoWidth={1869}
            videoHeight={1670}
          />
        </div>

        {/* Picture two: the brand's own board in motion, one silent loop. It
            keeps the film's shape, so the board is read whole rather than as
            a sliver, and lies across the foot of the hero on a tablet. */}
        <MovingPicture variant="square" className="order-5 col-span-12 md:order-3 md:col-start-1 md:row-start-3 md:col-span-12 lg:col-start-auto lg:row-start-auto lg:col-span-6" />

        {/* Statement one */}
        <div className="order-3 col-span-12 flex flex-col justify-between rounded-lg bg-deep-black p-2 md:p-3 md:order-4 md:col-start-1 md:row-start-2 md:col-span-6 md:h-[34vh] lg:col-start-auto lg:row-start-auto lg:col-span-3 lg:h-auto">
          <p className="font-display text-[22px] font-bold leading-tight text-soft-white md:text-title">
            {hero.title}
          </p>
          <Link
            href={hero.secondaryCta.href}
            className="mt-4 inline-flex w-fit items-center gap-1 text-small font-semibold text-innovation-orange"
          >
            {hero.secondaryCta.label}
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Statement two */}
        <div className="order-4 col-span-12 flex flex-col justify-between rounded-lg bg-innovation-orange p-2 md:p-3 md:order-5 md:col-start-7 md:row-start-2 md:col-span-6 md:h-[34vh] lg:col-start-auto lg:row-start-auto lg:col-span-3 lg:h-auto">
          <p className="text-body leading-snug text-pure-black">
            {hero.description}
          </p>
          <Link
            href={hero.primaryCta.href}
            className="mt-4 inline-flex w-fit items-center rounded-lg bg-pure-black px-3 py-2 text-body font-semibold text-soft-white transition-colors hover:bg-deep-black"
          >
            {hero.primaryCta.label}
          </Link>
        </div>
        </div>
      </div>
    </section>
  );
}
