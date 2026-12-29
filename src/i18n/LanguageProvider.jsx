"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { deTerms, translations } from "./translations";

const STORAGE_KEY = "portfolio-language";
const LanguageContext = createContext({ locale: "en", t: (key) => key, term: (text) => text, setLocale: () => {} });

export function LanguageProvider({ children }) {
  const [locale, setLocaleState] = useState("en");

  // The page is prerendered in English, so a saved choice is applied after it loads.
  // Browsers that block storage throw on any access to it; the site then just starts in English.
  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === "de") setLocaleState("de");
    } catch {}
  }, []);

  useEffect(() => { document.documentElement.lang = locale; }, [locale]);

  const setLocale = (next) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {}
  };

  /** Interface text, by key. */
  const t = (key) => translations[locale]?.[key] ?? translations.en[key] ?? key;
  /** A short term from the data or an illustration, by its English text. Names such as "Docker" stay as they are. */
  const term = (text) => (locale === "de" ? deTerms[text] ?? text : text);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t, term }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
