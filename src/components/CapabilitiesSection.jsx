"use client";

import React from "react";
import { useLanguage } from "../i18n/LanguageProvider";

const capabilities = [
  ["Full-Stack Engineering", "Product features carried from React interfaces through services and data to production."],
  ["Backend Development", "Python and FastAPI services and database-backed workflows."],
  ["System Architecture", "Solution design and technical decisions across connected products."],
  ["API Development", "REST APIs, plus integration of third-party APIs and services."],
  ["Database Design", "Relational and document data with PostgreSQL, MySQL and MongoDB."],
  ["Device Integrations", "Cameras, intrusion panels and people-counting devices, coordinated with OEMs."],
  ["Messaging Systems", "RabbitMQ, MQTT and WebSocket for device data and real-time alerts."],
  ["Deployment & Maintenance", "Docker deployments, production support and troubleshooting."],
  ["Technical Leadership", "Leading and guiding a team of 15, with planning across departments."],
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
    ["Technische Führung", "Leitung und Anleitung eines Teams mit 15 Personen, mit abteilungsübergreifender Planung."],
  ];
  return <section id="capabilities" className="section section--alt">
    <div className="wrap">
      <div className="section-head">
        <h2>{t("expertiseTitle")}</h2>
        <p>{t("expertiseIntro")}</p>
      </div>
      <dl className="pairs pairs--three">
        {(locale === "de" ? deCapabilities : capabilities).map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
      </dl>
    </div>
  </section>;
}
