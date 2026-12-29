"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { useActiveSection } from "../hooks/useActiveSection";
import { useLanguage } from "../i18n/LanguageProvider";

const stops = {
  highlights: ["Highlights", "The short version: experience, products, growth and recognition."],
  work: ["Selected work", "These are the real systems I helped build across IoT, APIs and product delivery."],
  leadership: ["Experience", "From responsive UI work to owning full-stack delivery and helping teams move together."],
  capabilities: ["Expertise", "From a single integration to complete ownership of a product."],
  toolkit: ["Toolkit", "The right tools, from interface to infrastructure, selected for the product problem."],
  education: ["Learning", "An engineering foundation that continues to grow through real product work."],
  achievements: ["Achievements", "Recognition at work, published research and continued learning."],
};

// Tap the portrait for a note about the current section. The note only opens by itself on
// screens wide enough to have an empty margin for it, so it never covers the content.
export default function SectionGuide() {
  const { locale, t } = useLanguage();
  const section = useActiveSection();
  const [open, setOpen] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const deStops = {
    highlights: ["Highlights", "Kurzfassung: Erfahrung, Produkte, Entwicklung und Anerkennung."],
    work: ["Ausgewählte Arbeit", "Dies sind die realen Systeme, die ich in den Bereichen IoT, APIs und Produktbereitstellung mit aufgebaut habe."],
    leadership: ["Erfahrung", "Von responsiven UI-Arbeiten bis zur Verantwortung für die Full-Stack-Auslieferung und Teamkoordination."],
    capabilities: ["Expertise", "Von einer einzelnen Integration bis zur vollständigen Verantwortung für ein Produkt."],
    toolkit: ["Werkzeuge", "Die passenden Werkzeuge von der Oberfläche bis zur Infrastruktur – ausgewählt für die jeweilige Produktaufgabe."],
    education: ["Lernen", "Eine technische Grundlage, die durch praktische Produktarbeit weiter wächst."],
    achievements: ["Erfolge", "Anerkennung bei der Arbeit, veröffentlichte Forschung und kontinuierliches Lernen."],
  };
  const stop = locale === "de" ? deStops[section] : stops[section];

  useEffect(() => {
    if (quiet || !stops[section] || !window.matchMedia("(min-width: 1960px)").matches) {
      setOpen(false);
      return;
    }
    setOpen(true);
    const timer = setTimeout(() => setOpen(false), 4500);
    return () => clearTimeout(timer);
  }, [section, quiet]);

  return <aside className="guide" aria-label={t("guide")} inert={!stop} data-visible={Boolean(stop)}>
    {stop && open && <div className="guide__note" id="guide-note" key={section}>
      <b>{stop[0]}</b>
      <p>{stop[1]}</p>
      <button type="button" aria-label={t("closeNote")} onClick={() => { setOpen(false); setQuiet(true); }}><X size={18}/></button>
    </div>}
    <button
      type="button"
      className="guide__portrait"
      aria-label={open ? t("hideNote") : t("showNote")}
      aria-expanded={open}
      onClick={() => setOpen((value) => !value)}
    >
      <Image src="/images/pratik-kulkarni.png" alt="" width={56} height={56}/>
    </button>
  </aside>;
}
