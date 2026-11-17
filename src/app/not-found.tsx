"use client";

import { Inter, Manrope } from "next/font/google";
import Link from "next/link";
import { LetterBoard } from "@/components/brand/LetterBoard";
import { getErrorCopy } from "@/lib/content";
import { useCookieLocale } from "@/lib/locale-context";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export default function RootNotFound() {
  const locale = useCookieLocale();
  const copy = getErrorCopy(locale);

  return (
    <div
      lang={locale}
      className={`${manrope.variable} ${inter.variable} flex min-h-screen flex-col bg-pure-black`}
    >
      <title>PRUCOPHIN</title>

      <div className="mx-auto flex min-h-screen w-full max-w-[88rem] flex-col px-4 py-4">
        <div className="board flex-1">
          <div className="col-span-12 flex flex-col justify-center rounded-lg bg-deep-black p-3 md:col-span-8">
            <h1 className="font-display text-[clamp(2.25rem,10vw,3rem)] font-extrabold leading-[1.02] tracking-tight text-soft-white md:text-[clamp(2.75rem,5.4vw,4rem)]">
              {copy.notFound.title}
            </h1>

            <p className="mt-4 max-w-[52ch] text-body text-soft-white">
              {copy.notFound.lead}
            </p>

            <Link
              href={copy.notFound.homeCta.href}
              className="mt-6 inline-flex w-fit items-center justify-center rounded-lg bg-innovation-orange px-3 py-2 text-body font-semibold text-pure-black transition-colors hover:bg-flame-red"
            >
              {copy.notFound.homeCta.label}
            </Link>
          </div>

          <div className="col-span-12 flex flex-col rounded-lg bg-graphite p-3 md:col-span-4">
            <LetterBoard code={copy.notFound.code} variant="missing" />
          </div>
        </div>
      </div>
    </div>
  );
}
