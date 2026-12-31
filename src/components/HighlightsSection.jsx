"use client";

import React from "react";
import { award, products } from "../data/portfolio";
import { useLanguage } from "../i18n/LanguageProvider";

const highlights = [
  ["3+ years", "From trainee to senior developer at one company since June 2023"],
  ["Team of 15", "Led and guided since June 2025, with planning across departments"],
  [`${products.length} products`, "Covering 5,400+ sites, 35,000+ cameras, 3,400+ intrusion panels and 1,000+ people-counting devices"],
  ["Employee of the Year", `${award.product}, FY ${award.year}`],
];

export default function HighlightsSection() {
  const { locale, t } = useLanguage();
  const deHighlights = [
    ["3+ Jahre", "Vom Trainee zum Senior-Entwickler in einem Unternehmen seit Juni 2023"],
    ["Team mit 15 Personen", "Leitung und Anleitung seit Juni 2025, mit abteilungs\u00adüber\u00adgreifender Planung"],
    [`${products.length} Produkte`, "Für 5.400+ Standorte, 35.000+ Kameras, 3.400+ Einbruch\u00admelde\u00adzentralen und 1.000+ Personenzähler"],
    ["Mitarbeiter des Jahres", `${award.productDe}, GJ ${award.year}`],
  ];
  const visible = locale === "de" ? deHighlights : highlights;
  return <section id="highlights" className="section">
    <div className="wrap">
      <div className="section-head">
        <h2>{t("highlights")}</h2>
      </div>
      <ul className="highlights">
        {visible.map(([title, text]) => <li key={title}>
          <b>{title}</b>
          <p>{text}</p>
        </li>)}
      </ul>
    </div>
  </section>;
}
