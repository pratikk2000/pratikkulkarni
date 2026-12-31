"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Footer from "./Footer";
import Header from "./Header";
import { usePageTitle } from "../hooks/usePageTitle";
import { useLanguage } from "../i18n/LanguageProvider";

export default function NotFound() {
  const { t } = useLanguage();
  usePageTitle("Page not found | Pratik Kulkarni", "Seite nicht gefunden | Pratik Kulkarni");
  return <>
    <a className="skip-link" href="#main">{t("skip")}</a>
    <Header current="none"/>
    <main id="main" tabIndex={-1} className="section">
      <div className="wrap">
        <div className="section-head">
          <h1>{t("notFoundTitle")}</h1>
          <p>{t("notFoundText")}</p>
        </div>
        <Link className="text-link" href="/"><ArrowLeft size={17}/> {t("backHome")}</Link>
      </div>
    </main>
    <Footer/>
  </>;
}
