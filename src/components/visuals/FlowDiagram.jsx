"use client";

import React from "react";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageProvider";

function Row({ items }) {
  const { term } = useLanguage();
  return <ul>{items.map((item) => <li key={item}>{term(item)}</li>)}</ul>;
}

/** Who or what a project connects. */
export default function FlowDiagram({ from, core, to }) {
  const { term } = useLanguage();
  return <div className="visual flow">
    <Row items={from}/>
    <ArrowDown size={18} aria-hidden="true"/>
    <b>{term(core)}</b>
    <ArrowDown size={18} aria-hidden="true"/>
    <Row items={to}/>
  </div>;
}
