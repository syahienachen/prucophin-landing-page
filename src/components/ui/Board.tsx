import type { ReactNode } from "react";
import Link from "next/link";

/**
 * The board: one 12-column grid with 8px gaps, six columns and 6px gaps on a
 * phone. Tiles are filled, never outlined, and separated by space and by a
 * step in tone.
 */
export function Board({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`board ${className}`}>{children}</div>;
}

/**
 * One rhythm for every section: the same outer margins, and a gap between
 * sections that is clearly larger than any gap inside one. Every section
 * shares this box, so the board's columns line up from the hero to the
 * footer.
 */
export function Section({
  children,
  className = "",
  bleed = false,
}: {
  children: ReactNode;
  className?: string;
  bleed?: boolean;
}) {
  return (
    <section className={`py-12 md:py-16 ${className}`}>
      <div
        className={
          bleed
            ? "w-full"
            : "mx-auto w-full max-w-[88rem] px-4"
        }
      >
        {children}
      </div>
    </section>
  );
}

export type TileTone =
  | "surface"
  | "raised"
  | "field"
  | "accent"
  | "flame"
  | "deep";

const TONES: Record<TileTone, string> = {
  surface: "bg-deep-black text-soft-white",
  raised: "bg-graphite text-soft-white",
  field: "bg-charcoal text-soft-white",
  accent: "bg-innovation-orange text-pure-black",
  flame: "bg-flame-red text-pure-black",
  deep: "bg-deep-red text-soft-white",
};

export function Tile({
  tone = "surface",
  className = "",
  children,
}: {
  tone?: TileTone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`rounded-lg p-3 ${TONES[tone]} ${className}`}>{children}</div>
  );
}

/**
 * The one action on a screen. Flat, one fill, one radius, the same radius as
 * every tile on the page.
 */
export function Action({
  href,
  children,
  tone = "accent",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: "accent" | "solid";
  className?: string;
}) {
  const fill =
    tone === "accent"
      ? "bg-innovation-orange text-pure-black hover:bg-flame-red"
      : "bg-soft-white text-pure-black hover:bg-silver";

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-lg px-3 py-2 text-body font-semibold transition-colors ${fill} ${className}`}
    >
      {children}
    </Link>
  );
}
