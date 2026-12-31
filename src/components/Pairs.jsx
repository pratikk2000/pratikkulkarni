import React from "react";

/** A list of short titles, each with a sentence. */
export default function Pairs({ items }) {
  return <dl className="pairs">
    {items.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
  </dl>;
}
