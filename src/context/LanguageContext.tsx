"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { fa } from "@/locales/fa";
import { ku } from "@/locales/ku";
import { en } from "@/locales/en";
import type { Dictionary, Locale } from "@/locales/types";

interface LanguageContextValue {
  locale: Locale;
  dir: "rtl" | "ltr";
  dict: Dictionary;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  selectedService: string;
  setSelectedService: (service: string) => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = "hadis-locale";

const dictionaries: Record<Locale, Dictionary> = { fa, ku, en };

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fa");
  const [selectedService, setSelectedService] = useState<string>("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (saved === "fa" || saved === "ku" || saved === "en") {
        setLocaleState(saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    const dir = locale === "en" ? "ltr" : "rtl";
    document.documentElement.lang = locale === "ku" ? "ckb" : locale;
    document.documentElement.dir = dir;
    document.title = dictionaries[locale].meta.title;
  }, [locale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleLocale = () => {
    const order: Locale[] = ["fa", "ku", "en"];
    const next = order[(order.indexOf(locale) + 1) % order.length];
    setLocale(next);
  };

  const dict = dictionaries[locale];
  const dir = locale === "en" ? "ltr" : "rtl";

  return (
    <LanguageContext.Provider
      value={{
        locale,
        dir,
        dict,
        setLocale,
        toggleLocale,
        selectedService,
        setSelectedService,
      }}
    >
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
