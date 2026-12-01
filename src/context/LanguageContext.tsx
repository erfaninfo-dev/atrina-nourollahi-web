"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { fa } from "@/locales/fa";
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

const STORAGE_KEY = "atrina-locale";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fa");
  const [selectedService, setSelectedService] = useState<string>("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (saved === "fa" || saved === "en") {
        setLocaleState(saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    const dir = locale === "fa" ? "rtl" : "ltr";
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.title = locale === "fa" ? fa.meta.title : en.meta.title;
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
    setLocale(locale === "fa" ? "en" : "fa");
  };

  const dict = locale === "fa" ? fa : en;
  const dir = locale === "fa" ? "rtl" : "ltr";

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
