"use client";

import React from "react";
import { profile } from "../data/portfolio";
import { useLanguage } from "../i18n/LanguageProvider";
import { GmailLogo, LinkedInLogo } from "./BrandIcons";

export default function ContactSection() {
  const { t } = useLanguage();
  return <section className="section contact" id="contact">
    <div className="wrap split">
      <div>
        <h2>{t("workTogether")}</h2>
        <p className="contact__status">{t("available")}</p>
      </div>
      <div>
        <p className="contact__text">{t("contactText")}</p>
        <ul className="contact__ways">
          <li><a href={profile.mailto}><GmailLogo size={30}/><span><b>{t("emailMe")}</b>{profile.email}</span></a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedInLogo size={28}/><span><b>LinkedIn</b>{t("connect")}</span></a></li>
        </ul>
      </div>
    </div>
  </section>;
}
