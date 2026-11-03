"use client";

import { useEffect, useState } from "react";
import { LOCALE_COOKIE, LOCALES, type Locale } from "@/lib/locale";

const LABELS: Record<Locale, string> = {
  en: "English",
  id: "Bahasa",
};

/**
 * The cookie is the single source of truth for the language, and proxy reads
 * it on every request. A full reload is the honest way to change it: the
 * server then renders the new language on the first paint. The write happens
 * in an effect because a render must not touch the document.
 */
export function LocaleSwitcher({ locale }: { locale: Locale }) {
  const [pending, setPending] = useState<Locale | null>(null);

  useEffect(() => {
    if (!pending) return;

    document.cookie = `${LOCALE_COOKIE}=${pending}; path=/; max-age=31536000; samesite=lax`;
    window.location.reload();
  }, [pending]);

  function pick(next: Locale) {
    if (next === locale) return;
    setPending(next);
  }

  return (
    <div className="flex items-center gap-1" role="group" aria-label="Language">
      {LOCALES.map((code) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            onClick={() => pick(code)}
            aria-current={active ? "true" : undefined}
            className={`rounded-lg px-2 py-1 text-caption transition-colors ${
              active
                ? "bg-innovation-orange text-pure-black font-semibold"
                : "text-silver hover:text-soft-white"
            }`}
          >
            {LABELS[code]}
          </button>
        );
      })}
    </div>
  );
}
