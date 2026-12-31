"use client";

import React from "react";
import { management } from "../data/portfolio";
import Pairs from "./Pairs";
import { useLanguage } from "../i18n/LanguageProvider";

const capabilities = [
  ["Full-Stack Engineering", "Product features carried from React interfaces through services and data to production."],
  ["Backend Development", "Python and FastAPI services and database-backed workflows."],
  ["System Architecture", "Solution design and technical decisions across connected products."],
  ["API Development", "REST APIs, plus integration of third-party APIs and services."],
  ["Database Design", "Relational and document data with PostgreSQL, MySQL and MongoDB."],
  ["Device Integrations", "Cameras, intrusion panels and people-counting devices, coordinated with OEMs."],
  ["Messaging Systems", "RabbitMQ, MQTT and WebSocket for device data and real-time alerts."],
  ["Forward Deployed Engineering (FDE)", "Working directly with customers, from requirements and integration through Docker deployment to production support."],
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
    ["Forward Deployed Engineering (FDE)", "Direkte Arbeit mit Kunden, von Anforderungen und Integration über Docker-Deployments bis zum Produktionssupport."],
  ];
  return <section id="capabilities" className="section section--alt">
    <div className="wrap">
      <div className="section-head">
        <h2>{t("expertiseTitle")}</h2>
        <p>{t("expertiseIntro")}</p>
      </div>
      <div className="sides">
        <div>
          <h3>{t("technologySide")}</h3>
          <Pairs items={locale === "de" ? deCapabilities : capabilities}/>
        </div>
        <div>
          <h3>{t("managementSide")}</h3>
          <Pairs items={management[locale]}/>
        </div>
      </div>
    </div>
  </section>;
}
