"use client";

import React from "react";
import { responsibilities, roles } from "../data/portfolio";
import { useLanguage } from "../i18n/LanguageProvider";

export default function LeadershipSection() {
  const { locale, t } = useLanguage();
  const deResponsibilities = [
    "Umfassende Verantwortung für Features",
    "Full-Stack-Entwicklung",
    "Technische Entscheidungsfindung",
    "Komplexe Problemlösung",
    "Backend- und Frontend-Architektur",
    "Integrationen von Drittanbietern und Hardware",
    "Produktionsbereitstellungen",
    "Anleitung von Junior-Entwicklern",
    "Abstimmung mit Lieferanten und OEMs",
  ];
  const deRoles = [
    ["Senior Full-Stack-Entwickler", "Nov. 2026 bis heute", "Technische Verantwortung, Architektur und Engineering-Entscheidungen, Produktionszuverlässigkeit, OEM-Abstimmung, Planung und Anleitung für Junior-Entwickler."],
    ["Full-Stack-Entwickler", "Juni 2025 bis Okt. 2026", "Umfassende Produktfunktionen, FastAPI-Dienste, datenbankgestützte Workflows, Drittanbieterintegrationen, Docker-Deployments und Produktionssupport."],
    ["Junior UI-Entwickler", "Nov. 2023 bis Mai 2025", "Responsive React- und Redux-Oberflächen, Dashboards, wiederverwendbare Komponenten, REST-API-Integration und Produktabläufe."],
    ["Trainee UI-Entwickler", "Juni 2023 bis Okt. 2023", "Start im R&D-Team mit React-Oberflächen, wiederverwendbaren UI-Komponenten und API-Integrationen."],
  ];
  return <section id="leadership" className="section">
    <div className="wrap">
      <div className="section-head">
        <h2>{t("experienceTitle")}</h2>
        <p>{t("experienceIntro")}</p>
      </div>
      <div className="experience">
        <ol className="roles">
          {roles.map(({ title, dates, work }, index) => <li key={title}>
            <p className="roles__dates">{locale === "de" ? deRoles[index][1] : dates}</p>
            <h3>{locale === "de" ? deRoles[index][0] : title}</h3>
            <p>{locale === "de" ? deRoles[index][2] : work}</p>
          </li>)}
        </ol>
        <div className="card experience__focus">
          <h3>{t("ownershipTitle")}</h3>
          <ul className="checks">{(locale === "de" ? deResponsibilities : responsibilities).map((item) => <li key={item}>{item}</li>)}</ul>
          <p>{t("ownershipText")}</p>
        </div>
      </div>
    </div>
  </section>;
}
