"use client";

import React from "react";
import ProjectLogo from "./ProjectLogo";
import { responsibilities, roles } from "../data/portfolio";
import { useLanguage } from "../i18n/LanguageProvider";

export default function LeadershipSection() {
  const { locale, t } = useLanguage();
  const deResponsibilities = [
    "Durchgängige Verantwortung für Funktionen",
    "Full-Stack-Entwicklung",
    "Technische Entscheidungsfindung",
    "Backend- und Frontend-Architektur",
    "Integrationen von Drittanbietern und Hardware",
    "Produktionsbereitstellungen",
    "Abstimmung mit Lieferanten und OEMs",
    "Teamleitung und Anleitung",
    "Projekt- und abteilungsübergreifende Planung",
  ];
  const deRoles = [
    ["Senior Full-Stack-Entwickler", "Nov. 2026 bis heute", "Technische Verantwortung, Architektur- und Entwicklungsentscheidungen, Produktionszuverlässigkeit, OEM-Abstimmung und Planung. Weiterhin Leitung des Teams mit 15 Personen."],
    ["Full-Stack-Entwickler", "Juni 2025 bis Okt. 2026", "Von Beginn an Leitung und Anleitung eines Teams mit 15 Personen. Umfassende Produktfunktionen, FastAPI-Dienste, datenbankgestützte Workflows, Drittanbieterintegrationen, Docker-Deployments und Produktionssupport."],
    ["Junior UI-Entwickler", "Nov. 2023 bis Mai 2025", "Responsive React- und Redux-Oberflächen, Dashboards, wiederverwendbare Komponenten, REST-API-Integration und Produktabläufe."],
    ["Trainee UI-Entwickler", "Juni 2023 bis Okt. 2023", "Start im Forschungs- und Entwicklungsteam mit React-Oberflächen, wiederverwendbaren UI-Komponenten und API-Integrationen."],
  ];
  return <section id="leadership" className="section">
    <div className="wrap">
      <div className="section-head section-head--logo">
        <ProjectLogo slug="iam"/>
        <h2>{t("experienceTitle")}</h2>
        <p>{t("experienceIntro")}</p>
      </div>
      <div className="experience">
        <ol className="roles">
          {roles.map(({ title, dates, work }, index) => <li key={title}>
            <p className="roles__dates">{locale === "de" ? deRoles[index][1] : dates}</p>
            <div>
              <h3>{locale === "de" ? deRoles[index][0] : title}</h3>
              <p>{locale === "de" ? deRoles[index][2] : work}</p>
            </div>
          </li>)}
        </ol>
        <div className="experience__focus">
          <h3>{t("ownershipTitle")}</h3>
          <ul className="checks">{(locale === "de" ? deResponsibilities : responsibilities).map((item) => <li key={item}>{item}</li>)}</ul>
          <p>{t("ownershipText")}</p>
        </div>
      </div>
    </div>
  </section>;
}
