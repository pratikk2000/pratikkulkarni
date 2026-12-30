import React from "react";

const SECONDS_PER_STEP = 1.6;

/** The steps of a system in order. A marker travels along them and lights up each one as it arrives. */
export default function SystemFlow({ steps }) {
  return <ol className="flow-steps" style={{ "--steps": steps.length, "--cycle": `${steps.length * SECONDS_PER_STEP}s` }}>
    {steps.map(([title, text], index) => <li key={title} style={{ "--delay": `${index * SECONDS_PER_STEP}s` }}>
      <span className="flow-steps__node" aria-hidden="true">{index + 1}</span>
      <div><h3>{title}</h3><p>{text}</p></div>
    </li>)}
  </ol>;
}
