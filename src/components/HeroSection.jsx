"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";

/** The background continues the wall in the photograph, so the photo has no visible edge. */
export default function HeroSection() {
  const { t } = useLanguage();
  return <section className="hero" id="home">
    <Image className="hero__photo" src="/images/pratik-kulkarni.png" alt="Pratik Kulkarni" width={1254} height={1254} sizes="(max-width: 860px) 100vw, 680px" preload fetchPriority="high"/>
    <div className="wrap">
      <div className="hero__copy">
        <p className="hero__role">{t("heroLabel")}</p>
        <h1>{t("heroTitle")}</h1>
        <p className="hero__intro">{t("heroIntro")}</p>
        <div className="actions">
          <a className="button button--solid" href="#work">{t("viewProjects")} <ArrowRight size={18}/></a>
          <a className="button" href="/Resume.pdf" target="_blank" rel="noreferrer"><Download size={18}/> {t("downloadResume")}</a>
        </div>
      </div>
    </div>
  </section>;
}
