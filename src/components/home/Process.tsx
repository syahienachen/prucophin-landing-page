"use client";

import { useState } from "react";
import { Section } from "@/components/ui/Board";
import { getSiteContent } from "@/lib/content";
import type { Locale } from "@/lib/locale";

/*
  The order of the stages is carried by tone, running dark to light through
  the brand's own surface colours.
*/
const PANES = [
  "bg-pure-black text-soft-white",
  "bg-deep-black text-soft-white",
  "bg-graphite text-soft-white",
  "bg-charcoal text-soft-white",
  "bg-soft-white text-pure-black",
];

export function Process({ locale }: { locale: Locale }) {
  const { process } = getSiteContent(locale);
  const [open, setOpen] = useState(0);

  return (
    <Section>
      <div className="grid gap-4 md:grid-cols-12 md:gap-1">
        <div className="md:col-span-5">
          <h2 className="font-display text-headline font-extrabold leading-tight text-soft-white">
            {process.title}
          </h2>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <p className="max-w-[52ch] text-body text-soft-white">
            {process.description}
          </p>
        </div>
      </div>

      {/* Desktop: one row of panels, the open one taking the space */}
      <div className="mt-10 hidden md:flex md:h-[460px]">
        {process.steps.map((step, index) => {
          const isOpen = index === open;

          return (
            <button
              key={step.title}
              type="button"
              onClick={() => setOpen(index)}
              aria-expanded={isOpen}
              className={`relative flex flex-col overflow-hidden text-left transition-[flex] duration-500 ease-out  ${isOpen ? "p-3" : "pl-2 pr-2.5 pb-2"} ${PANES[index % PANES.length]}`}
              style={{ flex: isOpen ? "1 1 58%" : "0 0 64px" }}
            >
              {isOpen ? (
                <>
                  <h3 className="font-display text-title font-bold leading-tight">
                    {step.title}
                  </h3>
                  <p className="mt-auto max-w-[46ch] text-small opacity-80">
                    {step.description}
                  </p>
                </>
              ) : (
                /* The stage name runs along the right edge of its spine, so
                   the closed panes line up with the page's outer margin. */
                <span className="mt-auto self-end whitespace-nowrap text-small font-bold [writing-mode:vertical-rl] [transform:rotate(180deg)]">
                  {step.title}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Phone: the same stages as a stack of bars */}
      <div className="mt-8 flex flex-col gap-1 md:hidden">
        {process.steps.map((step, index) => {
          const isOpen = index === open;

          return (
            <button
              key={step.title}
              type="button"
              onClick={() => setOpen(index)}
              aria-expanded={isOpen}
              className={`rounded-lg p-3 text-left ${PANES[index % PANES.length]}`}
            >
              <span className="font-display text-body font-bold">
                {step.title}
              </span>
              {isOpen ? (
                <span className="mt-2 block text-small opacity-80">
                  {step.description}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </Section>
  );
}
