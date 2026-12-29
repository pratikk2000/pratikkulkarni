"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { profile } from "../data/portfolio";
import { useLanguage } from "../i18n/LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();
  return <footer className="footer">
    <div className="wrap">
      <span>© {new Date().getFullYear()} {profile.name}. {t("footerSuffix")}</span>
      <Link href="/#home">{t("backToTop")} <ArrowUp size={16}/></Link>
    </div>
  </footer>;
}
