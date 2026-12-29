"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { profile } from "../data/portfolio";
import { useLanguage } from "../i18n/LanguageProvider";

export default function HeroSection() {
  const { t } = useLanguage();
  return <section className="hero" id="home">
    <div className="wrap hero__grid">
      <div className="hero__copy">
        <p className="label">{t("heroLabel")}</p>
        <h1>{t("heroTitle")}</h1>
        <p className="hero__intro">{t("heroIntro")}</p>
        <div className="actions">
          <a className="button button--solid" href="#work">{t("viewProjects")} <ArrowRight size={18}/></a>
          <a className="button" href="/Resume.pdf" target="_blank" rel="noreferrer"><Download size={18}/> {t("downloadResume")}</a>
        </div>
      </div>
      <div className="hero__photo">
        <Image src="/images/pratik-kulkarni.png" alt="Pratik Kulkarni" width={400} height={400} sizes="(max-width: 860px) 300px, 400px" preload fetchPriority="high"/>
      </div>
    </div>
  </section>;
}
