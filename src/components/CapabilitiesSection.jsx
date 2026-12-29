"use client";

import React from "react";
import { Cpu, Database, Layers3, MessagesSquare, Network, Plug, Server, ServerCog, Users } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";

const capabilities = [
  [Layers3, "Full-Stack Engineering", "Product features carried from React interfaces through services and data to production."],
  [Server, "Backend Development", "Python and FastAPI services and database-backed workflows."],
  [Network, "System Architecture", "Solution design and technical decisions across connected products."],
  [Plug, "API Development", "REST APIs, plus integration of third-party APIs and services."],
  [Database, "Database Design", "Relational and document data with PostgreSQL, MySQL and MongoDB."],
  [Cpu, "Device Integrations", "Cameras, intrusion panels and people-counting devices, coordinated with OEMs."],
  [MessagesSquare, "Messaging Systems", "RabbitMQ, MQTT and WebSocket for device data and real-time alerts."],
  [ServerCog, "Deployment & Maintenance", "Docker deployments, production support and troubleshooting."],
  [Users, "Technical Leadership", "Technical planning, team coordination and guidance for junior developers."],
];

export default function CapabilitiesSection() {
  const { locale, t } = useLanguage();
  const deCapabilities = [
    ["Full-Stack-Entwicklung", "Produktfunktionen von React-Oberflächen über Dienste und Daten bis zur Produktion."],
    ["Backend-Entwicklung", "Python- und FastAPI-Dienste sowie datenbankgestützte Workflows."],
    ["Systemarchitektur", "Lösungsdesign und technische Entscheidungen für vernetzte Produkte."],
    ["API-Entwicklung", "REST-APIs sowie Integration von Drittanbieter-APIs und -Diensten."],
    ["Datenbankdesign", "Relationale und dokumentenbasierte Daten mit PostgreSQL, MySQL und MongoDB."],
    ["Geräteintegration", "Kameras, Einbruchmeldezentralen und Personen-Zählgeräte in Abstimmung mit OEMs."],
    ["Messaging-Systeme", "RabbitMQ, MQTT und WebSocket für Gerätedaten und Echtzeit-Alarme."],
    ["Deployment und Wartung", "Docker-Deployments, Produktionssupport und Fehlersuche."],
    ["Technische Führung", "Technische Planung, Teamkoordination und Anleitung für Junior-Entwickler."],
  ];
  return <section id="capabilities" className="section section--alt">
    <div className="wrap">
      <div className="section-head">
        <h2>{t("expertiseTitle")}</h2>
        <p>{t("expertiseIntro")}</p>
      </div>
      <ul className="capabilities">
        {capabilities.map(([Icon, title, text], index) => {
          const [deTitle, deText] = locale === "de" ? deCapabilities[index] : [title, text];
          return <li className="card" key={title}>
          <Icon size={24} strokeWidth={1.6} aria-hidden="true"/>
          <h3>{locale === "de" ? deTitle : title}</h3>
          <p>{locale === "de" ? deText : text}</p>
        </li>})}
      </ul>
    </div>
  </section>;
}
