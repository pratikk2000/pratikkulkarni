"use client";

import React from "react";
import Image from "next/image";
import { award, certifications, publication } from "../data/portfolio";
import { useLanguage } from "../i18n/LanguageProvider";

// Certificate and publication titles are shown as issued, in every language.
export default function AchievementsSection() {
  const { locale, t } = useLanguage();
  return <section id="achievements" className="section section--alt">
    <div className="wrap">
      <div className="section-head">
        <h2>{t("achievementsTitle")}</h2>
      </div>
      <div className="education">
        <article className="award" id="award">
          <Image {...award.image} alt={t("trophyAlt")} sizes="260px"/>
          <div>
            <h3>{t("employeeOfYear")} & {locale === "de" ? award.productDe : award.product}</h3>
            <p className="award__company">{award.company}, {t("fiscalYear")} {award.year}</p>
            <p>{locale === "de" ? "Ausgezeichnet für berufliche Leistungen, Performance und Engagement sowie für die Arbeit des GintiAI-Teams, das mit gemeinsamem Einsatz und harter Arbeit Maßstäbe gesetzt hat." : award.detail}</p>
          </div>
        </article>
        <article>
          <h3>{t("certificationsTitle")}</h3>
          <ul className="checks">{certifications.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
        <article>
          <h3>{t("publicationTitle")}</h3>
          <p className="education__strong">{publication.title}</p>
          <p>{locale === "de" ? "Gemeinsam erstellter Vorschlag für eine zentrale Webplattform, die Blutspender, Blutbanken und Krankenhäuser verbindet." : publication.summary}</p>
          <p>{locale === "de" ? publication.detailDe : publication.detail}</p>
          <p>{t("authors")}: {publication.authors}</p>
        </article>
      </div>
    </div>
  </section>;
}
