import Link from "next/link";
import { Section } from "@/components/ui/Board";
import { getSiteContent } from "@/lib/content";
import type { Locale } from "@/lib/locale";

/*
  Two halves butted together: a pale cell that states the position, and a
  dark cell that lists the reasons. The rows of the dark cell step in by a
  fixed measure, the way the boards of this page do.
*/
const STEP = ["md:w-full", "md:w-[96%]", "md:w-[92%]", "md:w-[88%]", "md:w-[84%]"];

/**
 * Two halves butted together: a pale cell that states the position, and a
 * dark cell that lists the reasons.
 */
export function WhyChooseUs({ locale }: { locale: Locale }) {
  const { whyChooseUs, nav } = getSiteContent(locale);

  return (
    <Section bleed>
      <div className="flex flex-col md:flex-row">
        <div className="flex min-h-[70svh] flex-col justify-between bg-soft-white p-4 md:min-h-[75svh] md:w-1/2 md:p-6">
          <h2 className="font-display text-headline font-extrabold leading-[1.05] text-pure-black">
            {whyChooseUs.headingLines.map((line, index) => (
              <span
                key={line}
                className={`block ${index === 1 ? "text-right" : "text-left"}`}
              >
                {line}
              </span>
            ))}
          </h2>

          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-[34ch] text-body text-pure-black/75">
              {whyChooseUs.lead}
            </p>
            <Link
              href={nav.cta.href}
              className="inline-flex w-fit shrink-0 items-center rounded-lg bg-pure-black px-3 py-2 text-small font-semibold text-soft-white transition-colors hover:bg-charcoal"
            >
              {nav.cta.label}
            </Link>
          </div>
        </div>

        <div className="flex flex-col md:min-h-[75svh] md:w-1/2">
          {whyChooseUs.items.map((item, index) => (
            <div
              key={item.title}
              className={`flex flex-1 flex-col justify-center gap-2 self-start p-4 md:flex-row md:gap-8 md:px-3.5 md:py-6 ${
                index % 2 === 0 ? "bg-pure-black" : "bg-deep-black"
              } ${STEP[index % STEP.length]}`}
            >
              <h3 className="font-display text-title font-bold leading-snug text-soft-white md:w-5/12">
                {item.title}
              </h3>
              <p className="max-w-[46ch] text-small text-soft-white md:w-7/12">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
