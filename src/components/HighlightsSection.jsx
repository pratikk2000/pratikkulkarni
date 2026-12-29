"use client";

import React from "react";
import { award, products } from "../data/portfolio";
import { useLanguage } from "../i18n/LanguageProvider";

const highlights = [
  ["3+ years", "Building full-stack products, from technical planning through production"],
  [`${products.length} products`, `${products.map(({ name }) => name).join(", ")}`],
  ["Trainee to senior", "Four roles of growing ownership at one company since June 2023"],
  ["Employee of the Year", `Integrated Active Monitoring, FY ${award.year}`],
];

export default function HighlightsSection() {
  const { locale, t } = useLanguage();
  const deHighlights = [
    ["3+ Jahre", "Entwicklung von Full-Stack-Produkten – von der technischen Planung bis zur Produktion"],
    [`${products.length} Produkte`, products.map(({ name }) => name).join(", ")],
    ["Vom Trainee zum Senior", "Vier Rollen mit wachsender Verantwortung in einem Unternehmen seit Juni 2023"],
    ["Mitarbeiter des Jahres", `Integrated Active Monitoring, GJ ${award.year}`],
  ];
  const visible = locale === "de" ? deHighlights : highlights;
  return <section id="highlights" className="section">
    <div className="wrap">
      <div className="section-head">
        <h2>{t("highlights")}</h2>
      </div>
      <ul className="highlights">
        {visible.map(([title, text]) => <li className="card" key={title}>
          <b>{title}</b>
          <p>{text}</p>
        </li>)}
      </ul>
    </div>
  </section>;
}
