"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Locale } from "@/data/languages";
import { translations } from "@/lib/translations";

export type { Locale } from "@/data/languages";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (source: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
);

function isLocale(value: string | null): value is Locale {
  return value === "id" || value === "en" || value === "ja";
}

function subscribeToLocale(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("fti-locale-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("fti-locale-change", callback);
  };
}

function getLocaleSnapshot(): Locale {
  const savedLocale = window.localStorage.getItem("fti-locale");
  return isLocale(savedLocale) ? savedLocale : "id";
}

function getServerLocaleSnapshot(): Locale {
  return "id";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeToLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot,
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((nextLocale: Locale) => {
    window.localStorage.setItem("fti-locale", nextLocale);
    window.dispatchEvent(new Event("fti-locale-change"));
  }, []);

  const t = useCallback(
    (source: string) =>
      locale === "id" ? source : (translations[source]?.[locale] ?? source),
    [locale],
  );

  const value = useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
