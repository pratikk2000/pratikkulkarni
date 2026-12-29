"use client";

import React from "react";
import { education, languages } from "../data/portfolio";
import { useLanguage } from "../i18n/LanguageProvider";

export default function EducationSection() {
  const { locale, t } = useLanguage();
  // Degree names stay as awarded: a German "Diplom" is a university degree, which a Diploma is not.
  const deEducation = [
    ["B.Tech, Computer Science & Engineering (Informatik)", "Deogiri Institute of Engineering and Management Studies", "Datenstrukturen und Algorithmen, Datenbanksysteme, Computernetze, Betriebssysteme, Software Engineering, Webtechnologien, KI und Machine Learning, Computerarchitektur und verteilte Systeme."],
    ["Diploma, Computer Engineering (Technische Informatik)", "MGM’s Polytechnic", "Programmierung, Datenstrukturen, Datenbanksysteme, Computernetze, Webtechnologien, Software Engineering, Betriebssysteme und Computerhardware."],
  ];
  return <section id="education" className="section">
    <div className="wrap">
      <div className="section-head">
        <h2>{t("education")}</h2>
      </div>
      <div className="education">
        {education.map(({ dates, title, awardedBy, detail, grade, study }, index) => <article className="card" key={dates}>
          <p className="education__dates">{locale === "de" ? dates.replace("to", "bis") : dates}</p>
          <h3>{locale === "de" ? deEducation[index][0] : title}</h3>
          <p>{locale === "de" ? deEducation[index][1] : detail} · {awardedBy}</p>
          <p className="education__grade">{grade}</p>
          <p>{locale === "de" ? deEducation[index][2] : study}</p>
        </article>)}
        <div className="card education__languages">
          <h3>{t("languagesTitle")}</h3>
          <ul className="tags">{languages.map(([name, level]) => <li key={name}>{locale === "de" ? ({ English: "Englisch", Hindi: "Hindi", Marathi: "Marathi" }[name]) : name}: {level === "Native" ? (locale === "de" ? "Muttersprache" : level) : level}</li>)}</ul>
        </div>
      </div>
    </div>
  </section>;
}
