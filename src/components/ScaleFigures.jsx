import React from "react";

/** Key figures of a product, such as how many devices it manages. */
export default function ScaleFigures({ items }) {
  return <dl className="scale">
    {items.map(([number, label]) => <div key={label}><dt>{label}</dt><dd>{number}</dd></div>)}
  </dl>;
}
