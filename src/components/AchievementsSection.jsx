"use client";

import React from "react";
import Image from "next/image";
import { award, certifications, publication, teamAward } from "../data/portfolio";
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
          <div>
            <h3>{t("employeeOfYear")}, {t("fiscalYear")} {award.year}</h3>
            <p className="award__company">{award.company}</p>
            <p>{locale === "de" ? "Für berufliche Leistungen, Performance und Engagement für die Unternehmensziele ausgezeichnet." : award.detail}</p>
          </div>
        </article>
        <article className="award award--photo">
          <Image {...teamAward.image} alt={t("trophyAlt")} sizes="260px"/>
          <div>
            <h3>{teamAward.title}, {t("fiscalYear")} {teamAward.year}</h3>
            <p className="award__company">{locale === "de" ? "GintiAI-Team, Integrated Active Monitoring" : teamAward.recipient}</p>
            <p>{locale === "de" ? "Verliehen an das Team hinter GintiAI, das mit gemeinsamem Engagement und harter Arbeit Maßstäbe gesetzt hat." : teamAward.detail}</p>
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
          <p>{publication.detail}</p>
          <p>{t("authors")}: {publication.authors}</p>
        </article>
      </div>
    </div>
  </section>;
}
