import React from "react";
import { Cpu, Database, Layers3, MessagesSquare, Network, Plug, Server, ServerCog, Users } from "lucide-react";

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
  return <section id="capabilities" className="section section--alt">
    <div className="wrap">
      <div className="section-head">
        <h2>Expertise and services</h2>
        <p>What I can take on, from a single integration to a complete product.</p>
      </div>
      <ul className="capabilities">
        {capabilities.map(([Icon, title, text]) => <li className="card" key={title}>
          <Icon size={24} strokeWidth={1.6} aria-hidden="true"/>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>)}
      </ul>
    </div>
  </section>;
}
