import React from "react";
import { award, products } from "../data/portfolio";

const highlights = [
  ["3+ years", "Building full-stack products, from technical planning through production"],
  [`${products.length} products`, `${products.map(({ name }) => name).join(", ")}`],
  ["Trainee to senior", "Four roles of growing ownership at one company since June 2023"],
  ["Employee of the Year", `Integrated Active Monitoring, FY ${award.year}`],
];

export default function HighlightsSection() {
  return <section id="highlights" className="section">
    <div className="wrap">
      <div className="section-head">
        <h2>Professional highlights</h2>
      </div>
      <ul className="highlights">
        {highlights.map(([title, text]) => <li className="card" key={title}>
          <b>{title}</b>
          <p>{text}</p>
        </li>)}
      </ul>
    </div>
  </section>;
}
