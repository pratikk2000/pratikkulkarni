"use client";

import { useEffect } from "react";
import { useLanguage } from "../i18n/LanguageProvider";

/** Shows the browser tab title in the chosen language. Pages are prerendered with the English one. */
export function usePageTitle(english, german) {
  const { locale } = useLanguage();
  const title = locale === "de" ? german : english;
  // Next.js can write the English title after this has run, so the title is put back when it changes.
  useEffect(() => {
    const apply = () => { if (document.title !== title) document.title = title; };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [title]);
}
