"use client";

import Link from "next/link";
import { useState } from "react";
import { Section } from "@/components/ui/Board";
import { getEngagementModels, getSiteContent } from "@/lib/content";
import type { Locale } from "@/lib/locale";

/*
  The tiles step up like a bar chart, bottoms on one baseline. The step is a
  minimum, not a fixed height: the copy inside wraps differently at every
  width, and a fixed height pushes the CTA out through the bottom edge of the
  card. A minimum lets a tile grow when its copy needs more room, so the CTA
  always stays inside while the step still reads as a step.
*/
const HEIGHTS = [
  "min-h-[470px]",
  "min-h-[550px]",
  "min-h-[460px] lg:min-h-[600px]",
];

/*
  The three models share the row but not its measure: each tile is a little
  narrower than the next, so the row never reads as three identical boxes. The
  questions narrow in the same way, which is what the matcher is doing.
*/
const WIDTHS = [
  "w-full md:flex-1 md:basis-[46%] lg:basis-[31%]",
  "w-[96%] md:flex-1 md:basis-[45%] lg:basis-[30%]",
  "w-[92%] md:flex-1 md:basis-[44%] lg:basis-[29%]",
];

const QUESTION_WIDTHS = ["w-full", "w-[96%]", "w-[92%]"];

/**
 * Three engagement models as tiles that step up like a bar chart. The
 * matcher is the live part of the page: three questions move the accent to
 * the model that fits the answer.
 */
export function Engagement({ locale }: { locale: Locale }) {
  const site = getSiteContent(locale);
  const models = getEngagementModels(locale);
  const [answers, setAnswers] = useState<(boolean | null)[]>([null, null, null]);

  const recommended = answers[2] ? 2 : answers[1] ? 1 : answers[0] ? 0 : -1;

  return (
    <Section>
      <div className="grid gap-6 md:grid-cols-12 md:gap-1">
        <div className="md:col-span-6">
          <h2 className="font-display text-headline font-extrabold leading-tight text-soft-white">
            {site.headings.engagement}
          </h2>
          <p className="mt-3 max-w-[46ch] text-body text-soft-white">
            {locale === "id"
              ? "Cara berbeda untuk bekerja bersama, dengan aturan main yang disepakati sejak awal."
              : "Different ways of working together, with the rules agreed before the first line of code."}
          </p>
        </div>

        <div className="md:col-start-7 md:col-span-6">
          <div className="rounded-lg bg-deep-black p-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-title font-bold text-soft-white">
                {site.matcher.heading}
              </h3>
              <p className="text-caption text-silver">{site.matcher.hint}</p>
            </div>

            <div className="mt-3 flex flex-col items-start gap-2">
              {site.matcher.questions.map((question, index) => (
                <div
                  key={question.text}
                  className={`flex flex-col gap-2 rounded-lg bg-graphite p-3 sm:flex-row sm:items-center sm:justify-between ${QUESTION_WIDTHS[index % QUESTION_WIDTHS.length]}`}
                >
                  <p className="text-small text-soft-white">{question.text}</p>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        setAnswers((current) =>
                          current.map((value, i) => (i === index ? true : value)),
                        )
                      }
                      aria-pressed={answers[index] === true}
                      className={`rounded-lg px-3 py-2 text-small transition-colors ${
                        answers[index] === true
                          ? "bg-innovation-orange font-semibold text-pure-black"
                          : "bg-charcoal text-silver hover:text-soft-white"
                      }`}
                    >
                      {question.yes}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setAnswers((current) =>
                          current.map((value, i) => (i === index ? false : value)),
                        )
                      }
                      aria-pressed={answers[index] === false}
                      className={`rounded-lg px-3 py-2 text-small transition-colors ${
                        answers[index] === false
                          ? "bg-soft-white font-semibold text-pure-black"
                          : "bg-charcoal text-silver hover:text-soft-white"
                      }`}
                    >
                      {question.no}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-start gap-2 md:flex-row md:flex-wrap md:items-end">
        {models.map((model, index) => {
          const isRecommended = recommended === index;
          const tone = isRecommended
            ? "bg-innovation-orange text-pure-black"
            : index === 2
              ? "bg-charcoal text-soft-white"
              : "bg-deep-black text-soft-white";

          return (
            <div
              key={model.slug}
              className={`flex flex-col justify-between rounded-lg p-3 ${tone} ${HEIGHTS[index]} ${WIDTHS[index]} transition-colors`}
            >
              <div className="flex flex-1 flex-col">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-title font-bold">{model.name}</h3>
                  {isRecommended ? (
                    <span className="rounded-lg bg-pure-black px-2 py-1 text-caption font-semibold text-soft-white">
                      {site.matcher.recommended}
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 max-w-[40ch] text-small opacity-80">
                  {model.short}
                </p>
                {/*
                  The list takes the slack the taller tile has, so the extra
                  room reads as air between the items rather than a hole
                  above the button.
                */}
                <ul className="mt-4 flex flex-1 flex-col justify-between gap-1">
                  {model.includes.map((item) => (
                    <li key={item} className="text-small opacity-90">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/contact"
                className={`mt-4 flex items-center rounded-lg p-3 text-small font-semibold transition-colors ${
                  isRecommended
                    ? "bg-pure-black text-soft-white hover:bg-deep-black"
                    : "bg-pure-black/40 text-soft-white hover:bg-pure-black"
                }`}
              >
                {model.cta}
              </Link>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
