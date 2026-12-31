"use client";

import React, { useState } from "react";
import { fdeSkills, projects, skillGroups } from "../data/portfolio";
import { useLanguage } from "../i18n/LanguageProvider";
import { deProjects } from "../i18n/translations";

export default function ToolkitSection() {
  const { locale, t, term } = useLanguage();
  const [selected, setSelected] = useState(null);
  const active = projects.find(({ name }) => name === selected);
  const deGroupTitles = ["Managementkompetenzen", "Forward Deployed Engineering (FDE)", "Frontend", "Backend und APIs", "Datenbanken und Speicher", "Messaging und Integrationen", "DevOps und Werkzeuge", "Maschinelles Lernen und Daten"];

  return <section id="toolkit" className="section section--alt">
    <div className="wrap">
      <div className="section-head">
        <h2>{t("skillsTitle")}</h2>
        <p>{t("skillsIntro")}</p>
      </div>
      <div className="toolkit__filter" role="group" aria-label={t("filterLabel")}>
        <button type="button" aria-pressed={!selected} onClick={() => setSelected(null)}>{t("everything")}</button>
        {projects.map(({ name, slug }) => <button
          key={name}
          type="button"
          aria-pressed={selected === name}
          onClick={() => setSelected(selected === name ? null : name)}
        >{(locale === "de" && deProjects[slug].name) || name}</button>)}
      </div>
      <dl className="toolkit__groups">
        {skillGroups.map(([title, skills], index) => <div key={title}>
          <dt>{locale === "de" ? deGroupTitles[index] : title}</dt>
          <dd><ul>
            {skills.map((skill) => <li key={skill} data-state={!active ? undefined : active.stack.includes(skill) ? "on" : "off"}>{term(skill)}</li>)}
          </ul>{skills === fdeSkills && <p>{t("fdeText")}</p>}</dd>
        </div>)}
      </dl>
    </div>
  </section>;
}
