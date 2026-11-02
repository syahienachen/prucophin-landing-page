"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type IndustryCard = { name: string; note: string };

const TONES = [
  "bg-deep-black text-soft-white",
  "bg-graphite text-soft-white",
  "bg-charcoal text-soft-white",
];

const PIN_HEIGHT = 200;

/*
  A closed card is a spine. Its width has to hold the vertical label inside
  the padding, and it has to be the same width whether the card was already
  passed or is still to come — otherwise the row runs out of room as the deck
  advances and the last card gets pushed off the end.
*/
const SPINE_WIDTH = "clamp(52px, 4.6vw, 68px)";

/**
 * A run of industries as a deck: the stage is pinned while the deck advances,
 * and the cards already passed collapse into spines at the left. Only the open
 * card carries its name in full size; the others are labels on their edge.
 */
export function IndustriesDeck({
  cards,
  heading,
  countLabel,
  listLabel,
  listHref,
}: {
  cards: IndustryCard[];
  heading: string;
  countLabel: string;
  listLabel: string;
  listHref: string;
}) {
  const wrapper = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const element = wrapper.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const travel = element.offsetHeight - window.innerHeight;
      const progress =
        travel <= 0 ? 0 : Math.min(1, Math.max(0, -rect.top / travel));

      setIndex(progress * (cards.length - 1));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [cards.length]);

  const bringForward = (target: number) => {
    const element = wrapper.current;
    if (!element) return;
    const travel = element.offsetHeight - window.innerHeight;
    const top = element.offsetTop + (target / (cards.length - 1)) * travel;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div
      ref={wrapper}
      className="relative hidden lg:block"
      style={{ height: `${PIN_HEIGHT}svh` }}
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center bg-pure-black">
        <h2 className="font-display text-headline font-extrabold leading-tight text-soft-white">
          {heading}
        </h2>

        <div className="mt-8 flex h-[380px] gap-1 overflow-hidden">
          {/* A sector of our own world: freight moving between Java's cities. */}
          <div className="w-[22%] shrink-0 overflow-hidden rounded-lg bg-graphite">
            <Image
              src="/images/bandung-jakarta-container-train-in-early-2000s.jpg"
              alt="A container train running from Bandung to the port of Tanjung Priok, Jakarta"
              width={1920}
              height={1515}
              className="h-full w-full object-cover grayscale"
            />
          </div>

          {cards.map((card, i) => {
            const distance = i - index;
            const open = Math.abs(distance) < 0.5;
            const passed = distance < -0.5;

            /*
              Every closed card is the same spine, whether it was passed or is
              still to come, so the row keeps one width for the whole scroll
              and the open card always has room to open into.
            */
            const flex = open ? "1 1 0%" : `0 0 ${SPINE_WIDTH}`;

            return (
              <button
                key={card.name}
                type="button"
                onClick={() => bringForward(i)}
                aria-label={card.name}
                className={`flex flex-col overflow-hidden rounded-lg text-left transition-[flex] duration-300 ease-out ${TONES[i % TONES.length]} ${
                  open ? "justify-between p-4" : "justify-end px-1 py-3"
                }`}
                style={{ flex }}
              >
                {open ? (
                  <>
                    <span className="font-display text-title font-bold leading-tight">
                      {card.name}
                    </span>
                    <span className="mt-4 max-w-[46ch] text-small text-soft-white">
                      {card.note}
                    </span>
                    <span className="mt-4 flex items-center justify-between text-small text-soft-white">
                      <span>{card.name}</span>
                      <span aria-hidden="true">→</span>
                    </span>
                  </>
                ) : (
                  /* The sectors still to come wait as spines of their own, so
                     the deck reads as a run of names rather than empty boxes. */
                  <span
                    className={`whitespace-nowrap font-display text-body font-bold [writing-mode:vertical-rl] [transform:rotate(180deg)] ${
                      passed ? "text-soft-white" : "text-silver"
                    }`}
                  >
                    {card.name}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between text-small text-soft-white">
          <span>
            {cards.length} {countLabel}
          </span>
          <Link href={listHref} className="text-innovation-orange">
            {listLabel}
          </Link>
        </div>
      </div>
    </div>
  );
}
