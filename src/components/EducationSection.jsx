import React from "react";
import { education, languages } from "../data/portfolio";

export default function EducationSection() {
  return <section id="education" className="section">
    <div className="wrap">
      <div className="section-head">
        <h2>Education</h2>
      </div>
      <div className="education">
        {education.map(({ dates, title, awardedBy, detail, grade, study }) => <article className="card" key={dates}>
          <p className="education__dates">{dates}</p>
          <h3>{title}</h3>
          <p>{detail} · {awardedBy}</p>
          <p className="education__grade">{grade}</p>
          <p>{study}</p>
        </article>)}
        <div className="card education__languages">
          <h3>Languages</h3>
          <ul className="tags">{languages.map(([name, level]) => <li key={name}>{name}: {level}</li>)}</ul>
        </div>
      </div>
    </div>
  </section>;
}
