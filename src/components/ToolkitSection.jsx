"use client";

import React, { useState } from "react";
import { projects, skillGroups } from "../data/portfolio";

export default function ToolkitSection() {
  const [selected, setSelected] = useState(null);
  const active = projects.find(({ name }) => name === selected);

  return <section id="toolkit" className="section section--alt">
    <div className="wrap">
      <div className="section-head">
        <h2>Technical skills</h2>
        <p>Pick a project to see what it runs on.</p>
      </div>
      <div className="toolkit__filter" role="group" aria-label="Highlight the tools used in a project">
        <button type="button" aria-pressed={!selected} onClick={() => setSelected(null)}>Everything</button>
        {projects.map(({ name }) => <button
          key={name}
          type="button"
          aria-pressed={selected === name}
          onClick={() => setSelected(selected === name ? null : name)}
        >{name}</button>)}
      </div>
      <dl className="toolkit__groups">
        {skillGroups.map(([title, skills]) => <div className="card" key={title}>
          <dt>{title}</dt>
          <dd><ul>
            {skills.map((skill) => <li key={skill} data-state={!active ? undefined : active.stack.includes(skill) ? "on" : "off"}>{skill}</li>)}
          </ul></dd>
        </div>)}
      </dl>
    </div>
  </section>;
}
