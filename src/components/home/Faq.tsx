import { getFaq, getSiteContent } from "@/lib/content";
import type { Locale } from "@/lib/locale";

/**
 * Every question owns a full-bleed band, and the bands alternate tone. All
 * answers are visible. Nothing is hidden behind a toggle.
 */
export function Faq({ locale }: { locale: Locale }) {
  const { headings } = getSiteContent(locale);
  const faq = getFaq(locale);

  return (
    <section>
      <div className="flex min-h-[30svh] items-end bg-innovation-orange p-4 md:min-h-[40svh] md:p-6">
        <h2 className="font-display text-[13vw] font-extrabold leading-[0.9] tracking-tight text-pure-black md:text-[7vw]">
          {headings.faq}
        </h2>
      </div>

      {faq.map((item, index) => (
        <div
          key={item.question}
          className={`grid gap-2 p-4 md:grid-cols-12 md:gap-8 md:p-6 ${
            index % 2 === 0 ? "bg-pure-black" : "bg-deep-black"
          }`}
        >
          <h3 className="font-display text-title font-bold leading-snug text-soft-white md:col-span-5">
            {item.question}
          </h3>
          <p className="max-w-[60ch] text-body text-soft-white md:col-span-6 md:col-start-7">
            {item.answer}
          </p>
        </div>
      ))}
    </section>
  );
}
