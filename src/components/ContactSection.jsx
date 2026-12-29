"use client";

import React from "react";
import { Linkedin, Mail } from "lucide-react";
import { profile } from "../data/portfolio";
import { useLanguage } from "../i18n/LanguageProvider";

export default function ContactSection() {
  const { t } = useLanguage();
  return <section className="section" id="contact">
    <div className="wrap">
      <div className="card contact">
        <p className="contact__status">{t("available")}</p>
        <h2>{t("workTogether")}</h2>
        <p>{t("contactText")}</p>
        <div className="actions">
          <a className="button button--solid" href={profile.mailto}><Mail size={18}/> {t("hire")}</a>
          <a className="button" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn</a>
        </div>
        <p className="contact__email">{t("writeTo")} <a href={profile.mailto}>{profile.email}</a></p>
      </div>
    </div>
  </section>;
}
