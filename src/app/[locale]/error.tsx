"use client";

import Link from "next/link";
import { useEffect } from "react";
import { LetterBoard } from "@/components/brand/LetterBoard";
import { DisciplineBand } from "@/components/site/DisciplineBand";
import { Reveal } from "@/components/motion/Reveal";
import { MovingPicture } from "@/components/ui/MovingPicture";
import { Section } from "@/components/ui/Board";
import { getErrorCopy, getSiteContent } from "@/lib/content";
import { useLocale } from "@/lib/locale-context";

export default function LocaleError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  const locale = useLocale();
  const copy = getErrorCopy(locale);
  const site = getSiteContent(locale);

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <section className="pt-4 md:pt-6">
        <div className="mx-auto w-full max-w-[88rem] px-4">
          <div className="board">
            <div className="col-span-12 flex flex-col gap-6 rounded-lg bg-deep-black p-3 md:col-span-7 md:flex-row md:justify-between md:gap-8">
              <div className="flex flex-col">
                <h1 className="font-display text-[clamp(2.25rem,10vw,3rem)] font-extrabold leading-[1.02] tracking-tight text-soft-white md:text-[clamp(2.75rem,6vw,3.5rem)] lg:text-[clamp(3.25rem,8vw,7rem)]">
                  {copy.error.title}
                </h1>

                <Reveal delay={90}>
                  <p className="mt-4 max-w-[46ch] text-body text-soft-white">
                    {copy.error.lead}
                  </p>
                </Reveal>

                <Reveal delay={150}>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={retry}
                      className="inline-flex items-center justify-center rounded-lg bg-innovation-orange px-3 py-2 text-body font-semibold text-pure-black transition-colors hover:bg-flame-red"
                    >
                      {copy.error.retryCta}
                    </button>
                    <Link
                      href={copy.error.homeCta.href}
                      className="text-body font-semibold text-innovation-orange transition-colors hover:text-flame-red"
                    >
                      {copy.error.homeCta.label}
                    </Link>
                  </div>
                </Reveal>
              </div>

              <div className="flex flex-col gap-2 md:max-w-[15rem] md:text-right">
                <p className="font-display text-title font-bold leading-tight text-innovation-orange">
                  {site.contact.direct.reply}
                </p>
                {error.digest ? (
                  <p className="text-caption text-silver">
                    {copy.error.reference.replace("{code}", error.digest)}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="col-span-12 flex flex-col rounded-lg bg-graphite p-3 md:col-span-5">
              <LetterBoard code={copy.error.code} variant="fault" />
            </div>
          </div>
        </div>
      </section>

      <Section>
        <div className="board">
          <div className="col-span-12 md:col-span-5">
            <MovingPicture variant="landscape" />
          </div>

          <div className="col-span-12 flex flex-col justify-center gap-3 rounded-lg bg-graphite p-3 md:col-span-7">
            <h2 className="font-display text-title font-bold leading-tight text-soft-white">
              {copy.error.contactHeading}
            </h2>
            <p className="max-w-[52ch] text-small text-soft-white">
              {copy.error.contactBody}
            </p>
            <a
              href={`mailto:${site.contact.direct.email}`}
              className="w-fit text-body font-semibold text-innovation-orange transition-colors hover:text-flame-red"
            >
              {site.contact.direct.email}
            </a>
          </div>
        </div>
      </Section>

      <DisciplineBand
        locale={locale}
        heading={site.headings.services}
        intro={copy.error.disciplineIntro}
      />
    </>
  );
}
