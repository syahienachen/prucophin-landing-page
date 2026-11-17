"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  isLocale,
  type Locale,
} from "@/lib/locale";

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

function subscribe(): () => void {
  return () => {
    return;
  };
}

function serverLocale(): Locale {
  return DEFAULT_LOCALE;
}

function cookieLocale(): Locale {
  const entry = document.cookie
    .split("; ")
    .find((item) => item.startsWith(`${LOCALE_COOKIE}=`));
  const value = entry?.split("=")[1];

  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export function useCookieLocale(): Locale {
  return useSyncExternalStore(subscribe, cookieLocale, serverLocale);
}
