import React from "react";
import { Linkedin, Mail } from "lucide-react";
import { profile } from "../data/portfolio";

export default function ContactSection() {
  return <section className="section" id="contact">
    <div className="wrap">
      <div className="card contact">
        <p className="contact__status">Available for freelance work</p>
        <h2>Let’s work together</h2>
        <p>Have a complex product problem? I’m available for product development and integrations across domains, from APIs and third-party services to connected devices, plus ongoing product engineering. Also open to senior and team leadership opportunities.</p>
        <div className="actions">
          <a className="button button--solid" href={profile.mailto}><Mail size={18}/> Hire Me</a>
          <a className="button" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn</a>
        </div>
        <p className="contact__email">Or write to <a href={profile.mailto}>{profile.email}</a></p>
      </div>
    </div>
  </section>;
}
