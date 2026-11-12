import Link from "next/link";
import { getServices, getSiteContent, type SiteContent } from "@/lib/content";
import { CONTACT_EMAIL, getLegalEntity, MISSING } from "@/lib/entity";
import type { Locale } from "@/lib/locale";

/*
  The wordmark is built, not set: every letter is knocked out of its own
  rectangle and the four letter-pairs take the four signature colours. The
  heights vary so the band reads as a construction rather than a line of type.
*/
const PAIRS = [
  { pair: "PRU", colour: "bg-innovation-orange" },
  { pair: "CO", colour: "bg-flame-red" },
  { pair: "PH", colour: "bg-deep-red" },
  { pair: "IN", colour: "bg-soft-white" },
];

const HEIGHTS = [100, 74, 90, 100, 66, 84, 100, 78, 92];

export function Footer({
  locale,
  content,
}: {
  locale: Locale;
  content?: SiteContent;
}) {
  const site = content ?? getSiteContent(locale);
  const services = getServices(locale);
  const { legalName } = getLegalEntity();
  const copyrightName = legalName === MISSING ? site.brand.name : legalName;
  const blocks = PAIRS.flatMap((group, groupIndex) =>
    group.pair.split("").map((letter) => ({
      letter,
      colour: group.colour,
      height: 0,
      groupIndex,
    })),
  );
  blocks.forEach((block, index) => {
    block.height = HEIGHTS[index % HEIGHTS.length];
  });

  return (
    <footer className="bg-graphite pt-8 pb-6 md:pt-10">
      {/* The same box the sections use, so the footer's margins are the
          page's margins at every width. */}
      <div className="mx-auto w-full max-w-[88rem] px-4">
        {/* The mark, built large */}
        <div
          className="flex h-[18vh] min-h-[120px] items-end gap-1 md:h-[22vh] md:min-h-[180px]"
          aria-hidden="true"
        >
          {blocks.map((block, index) => (
            <div
              key={`${block.letter}-${index}`}
              className={`flex flex-1 items-center justify-center text-[22px] font-extrabold tracking-tight text-graphite md:text-headline ${block.colour}`}
              style={{ height: `${block.height}%` }}
            >
              {block.letter}
            </div>
          ))}
        </div>
        <span className="sr-only">PRUCOPHIN</span>

        <div className="mt-10 grid gap-6 md:grid-cols-12">
          <div className="md:col-span-8">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              <div>
                <p className="text-caption font-semibold text-soft-white">
                  {site.footer.explore}
                </p>
                <ul className="mt-2 flex flex-col gap-1">
                  {site.nav.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-caption text-silver transition-colors hover:text-soft-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-caption font-semibold text-soft-white">
                  {site.footer.services}
                </p>
                <ul className="mt-2 flex flex-col gap-1">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="text-caption text-silver transition-colors hover:text-soft-white"
                      >
                        {service.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-caption font-semibold text-soft-white">
                  {site.brand.name}
                </p>
                <p className="mt-2 text-small text-silver">
                  {site.footer.description}
                </p>
              </div>

              <div>
                <p className="text-caption font-semibold text-soft-white">
                  {site.footer.contactHeading}
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-2 block text-caption text-silver transition-colors hover:text-soft-white"
                >
                  {CONTACT_EMAIL}
                </a>
                <Link
                  href="/contact"
                  className="mt-1 block text-caption text-innovation-orange"
                >
                  {site.footer.contactCta}
                </Link>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 md:text-right">
            <p className="text-caption text-silver">{site.brand.tagline}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-caption text-silver">
              {site.footer.copyright.replace("{name}", copyrightName)}
            </p>
            {site.footer.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-caption text-silver transition-colors hover:text-soft-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            href="/contact"
            className="rounded-lg bg-innovation-orange px-3 py-2 text-small font-semibold text-pure-black transition-colors hover:bg-flame-red"
          >
            {site.nav.cta.label}
          </Link>
        </div>
      </div>
    </footer>
  );
}
