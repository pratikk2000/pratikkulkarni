import React from "react";
import { Award } from "lucide-react";
import { award, certifications, publication } from "../data/portfolio";

export default function AchievementsSection() {
  return <section id="achievements" className="section section--alt">
    <div className="wrap">
      <div className="section-head">
        <h2>Achievements and certifications</h2>
      </div>
      <div className="education">
        <article className="card award" id="award">
          <Award size={32} strokeWidth={1.5} aria-hidden="true"/>
          <div>
            <h3>Employee of the Year, FY {award.year}</h3>
            <p className="award__company">{award.company}</p>
            <p>{award.detail}</p>
          </div>
        </article>
        <article className="card">
          <h3>Certifications and courses</h3>
          <ul className="checks">{certifications.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
        <article className="card">
          <h3>Research publication</h3>
          <p className="education__strong">{publication.title}</p>
          <p>{publication.summary}</p>
          <p>{publication.detail}</p>
          <p>Authors: {publication.authors}</p>
        </article>
      </div>
    </div>
  </section>;
}
