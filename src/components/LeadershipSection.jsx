import React from "react";
import { responsibilities, roles } from "../data/portfolio";

export default function LeadershipSection() {
  return <section id="leadership" className="section">
    <div className="wrap">
      <div className="section-head">
        <h2>Professional experience</h2>
        <p>From trainee to senior developer at Integrated Active Monitoring Pvt. Ltd., Pune.</p>
      </div>
      <div className="experience">
        <ol className="roles">
          {roles.map(({ title, dates, work }) => <li key={title}>
            <p className="roles__dates">{dates}</p>
            <h3>{title}</h3>
            <p>{work}</p>
          </li>)}
        </ol>
        <div className="card experience__focus">
          <h3>What I take ownership of</h3>
          <ul className="checks">{responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
          <p>Leadership, to me, starts with understanding the system, making good technical choices and helping people move through complex work together.</p>
        </div>
      </div>
    </div>
  </section>;
}
