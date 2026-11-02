import type { ReactNode } from "react";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { getSiteContent } from "@/lib/content";
import type { Locale } from "@/lib/locale";

/**
 * Every interior page opens the way the home page does: the name of the
 * thing in large type on the left, the supporting sentence under it, the one
 * action that starts the conversation, and what closes the other half of the
 * first screen on the right.
 */
export function PageHead({
  locale,
  title,
  lead,
  aside,
}: {
  locale: Locale;
  title: string;
  lead: string;
  aside?: ReactNode;
}) {
  const site = getSiteContent(locale);

  return (
    <section className="pt-4 md:pt-6">
      <div className="mx-auto w-full max-w-[88rem] px-4">
        <div className="board">
          <div className="col-span-12 md:col-span-8">
            {/*
              The title is painted on the first frame: it is never hidden
              behind a reveal, so a slow phone never shows an empty head.
            */}
            <h1 className="font-display text-[clamp(2.25rem,10vw,3rem)] font-extrabold leading-[1.02] tracking-tight text-soft-white md:text-[clamp(2.75rem,5.8vw,5rem)]">
              {title}
            </h1>

            <Reveal delay={90}>
              <p className="mt-4 max-w-[52ch] text-body text-soft-white">{lead}</p>
              <Link
                href={site.nav.cta.href}
                className="mt-6 inline-flex items-center justify-center rounded-lg bg-innovation-orange px-4 py-3 text-body font-semibold text-pure-black transition-colors hover:bg-flame-red"
              >
                {site.nav.cta.label}
              </Link>
            </Reveal>
          </div>

          {aside ? (
            <div className="col-span-12 md:col-span-4">
              <Reveal delay={180}>{aside}</Reveal>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
