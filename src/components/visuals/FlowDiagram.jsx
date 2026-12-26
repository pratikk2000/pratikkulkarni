import React from "react";
import { ArrowDown } from "lucide-react";

const Row = ({ items }) => <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>;

/** Who or what a project connects. */
export default function FlowDiagram({ from, core, to }) {
  return <div className="visual flow">
    <Row items={from}/>
    <ArrowDown size={18} aria-hidden="true"/>
    <b>{core}</b>
    <ArrowDown size={18} aria-hidden="true"/>
    <Row items={to}/>
  </div>;
}
