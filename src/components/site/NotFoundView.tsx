"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LetterBoard } from "@/components/brand/LetterBoard";
import { DisciplineBand } from "@/components/site/DisciplineBand";
import { Reveal } from "@/components/motion/Reveal";
import { MovingPicture } from "@/components/ui/MovingPicture";
import { Section } from "@/components/ui/Board";
import { getErrorCopy, getSiteContent } from "@/lib/content";
import { useLocale } from "@/lib/locale-context";

export function NotFoundView() {
  const locale = useLocale();
  const pathname = usePathname();
  const copy = getErrorCopy(locale);
  const site = getSiteContent(locale);

  return (
    <>
      <section className="pt-4 md:pt-6">
        <div className="mx-auto w-full max-w-[88rem] px-4">
          <div className="board">
            <div className="col-span-12 flex flex-col rounded-lg bg-deep-black p-3 md:col-span-7">
              <h1 className="font-display text-[clamp(2.25rem,10vw,3rem)] font-extrabold leading-[1.02] tracking-tight text-soft-white md:text-[clamp(2.75rem,6vw,3.5rem)] lg:text-[clamp(3.25rem,8vw,7rem)]">
                {copy.notFound.title}
              </h1>

              <Reveal delay={90}>
                <p className="mt-4 max-w-[52ch] text-body text-soft-white">
                  {copy.notFound.lead}
                </p>
              </Reveal>

              <Reveal delay={150}>
                <p className="mt-3 max-w-[52ch] text-small text-silver">
                  {copy.notFound.requested.replace("{path}", pathname)}
                </p>
              </Reveal>

              <Reveal delay={210}>
                <Link
                  href={copy.notFound.homeCta.href}
                  className="mt-6 inline-flex w-fit items-center justify-center rounded-lg bg-innovation-orange px-3 py-2 text-body font-semibold text-pure-black transition-colors hover:bg-flame-red"
                >
                  {copy.notFound.homeCta.label}
                </Link>
              </Reveal>
            </div>

            <div className="col-span-12 flex flex-col rounded-lg bg-graphite p-3 md:col-span-5">
              <LetterBoard code={copy.notFound.code} variant="missing" />
            </div>
          </div>
        </div>
      </section>

      <Section>
        <div className="board">
          <div className="col-span-12 md:col-span-7">
            <MovingPicture variant="landscape" />
          </div>

          <div className="col-span-12 flex flex-col justify-center gap-3 rounded-lg bg-innovation-orange p-3 md:col-span-5">
            <p className="text-small font-semibold text-pure-black">
              {copy.contact.label}
            </p>
            <p className="font-display text-title font-bold leading-tight text-pure-black">
              {copy.contact.note}
            </p>
            <Link
              href={copy.contact.href}
              className="inline-flex w-fit items-center rounded-lg bg-pure-black px-3 py-2 text-body font-semibold text-soft-white transition-colors hover:bg-graphite"
            >
              {copy.contact.cta}
            </Link>
          </div>
        </div>
      </Section>

      <DisciplineBand
        locale={locale}
        heading={site.headings.services}
        intro={copy.notFound.disciplineIntro}
      />
    </>
  );
}
