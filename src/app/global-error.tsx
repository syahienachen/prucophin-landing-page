"use client";

import { Inter, Manrope } from "next/font/google";
import Link from "next/link";
import { useEffect } from "react";
import { Face } from "@/components/brand/Face";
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

export default function GlobalError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  const locale = useCookieLocale();
  const copy = getErrorCopy(locale);

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html
      lang={locale}
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-pure-black">
        <title>PRUCOPHIN</title>

        <div className="mx-auto flex min-h-full w-full max-w-[88rem] flex-col px-4 py-4">
          <div className="flex items-center gap-2">
            <Face className="h-4 w-auto" />
            <span className="font-display text-body font-extrabold tracking-tight text-soft-white">
              PRUCOPHIN
            </span>
          </div>

          <div className="board mt-2 flex-1">
            <div className="col-span-12 flex flex-col justify-center rounded-lg bg-deep-black p-3 md:col-span-8">
              <h1 className="font-display text-[clamp(2.25rem,10vw,3rem)] font-extrabold leading-[1.02] tracking-tight text-soft-white md:text-[clamp(2.75rem,5.4vw,4rem)]">
                {copy.globalError.title}
              </h1>

              <p className="mt-4 max-w-[52ch] text-body text-soft-white">
                {copy.globalError.lead}
              </p>

              <p className="mt-3 max-w-[52ch] text-small text-silver">
                {copy.globalError.contactBody}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={retry}
                  className="inline-flex items-center justify-center rounded-lg bg-innovation-orange px-3 py-2 text-body font-semibold text-pure-black transition-colors hover:bg-flame-red"
                >
                  {copy.globalError.reloadCta}
                </button>
                <Link
                  href={copy.globalError.homeCta.href}
                  className="text-body font-semibold text-innovation-orange transition-colors hover:text-flame-red"
                >
                  {copy.globalError.homeCta.label}
                </Link>
              </div>
            </div>

            <div className="col-span-12 flex flex-col rounded-lg bg-graphite p-3 md:col-span-4">
              <LetterBoard code={copy.globalError.code} variant="fault" />
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
