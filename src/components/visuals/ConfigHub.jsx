"use client";

import React, { useState } from "react";
import { Camera, Siren, Users } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageProvider";

const devices = [
  { name: "People counters", feeds: "GintiAI", signal: "people", icon: Users, wire: "M0 150C60 150 40 50 100 50" },
  { name: "Cameras", feeds: "NetraAI", signal: "camera", icon: Camera, wire: "M0 150H100" },
  { name: "Intrusion panels", feeds: "SentrixAI", signal: "alarm", icon: Siren, wire: "M0 150C60 150 40 250 100 250" },
];

export default function ConfigHub() {
  const { term } = useLanguage();
  const [enabled, setEnabled] = useState({ people: true, camera: true, alarm: true });

  return <div className="visual hub">
    <div className="hub__core">CMS Admin</div>
    <svg className="hub__wires" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
      {devices.map(({ signal, wire }) => <g key={signal} data-on={enabled[signal]} style={{ "--signal": `var(--${signal})` }}>
        <path d={wire}/><path className="hub__flow" d={wire}/>
      </g>)}
    </svg>
    <div className="hub__devices">
      {devices.map(({ name, feeds, signal, icon: Icon }) => <button
        key={signal}
        type="button"
        role="switch"
        aria-checked={enabled[signal]}
        style={{ "--signal": `var(--${signal})` }}
        onClick={() => setEnabled((current) => ({ ...current, [signal]: !current[signal] }))}
      >
        <Icon size={24}/>
        <span><b>{term(name)}</b><small>{enabled[signal] ? `${term("Feeding")} ${feeds}` : term("Switched off")}</small></span>
        <i aria-hidden="true"/>
      </button>)}
    </div>
  </div>;
}
