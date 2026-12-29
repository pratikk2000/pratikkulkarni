"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navigation, profile } from "../data/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";
import { useLanguage } from "../i18n/LanguageProvider";

// Sections without a link of their own highlight the one before them.
const withoutLink = { highlights: "home", achievements: "education" };

/** `current` fixes the highlighted link on pages that are not the home page. */
export default function Header({ current }) {
  const { locale, setLocale, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef(null);
  const menuButton = useRef(null);
  const section = useActiveSection();
  const active = current ?? withoutLink[section] ?? section;
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 1200px)");
    const onPointerDown = (event) => {
      if (!header.current.contains(event.target)) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", closeMenu);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", closeMenu);
    };
  }, [menuOpen]);

  return <header className="topbar" ref={header}>
    <div className="wrap topbar__inner">
      <Link className="wordmark" href="/#home" aria-label={`${profile.name}, ${t("home")}`} onClick={closeMenu}><span aria-hidden="true">PK</span><b>{profile.name}</b></Link>
      <div className="topbar__actions">
        <button
          className="language-toggle"
          type="button"
          aria-label={t("switchLanguage")}
          onClick={() => setLocale(locale === "en" ? "de" : "en")}
        >
          <span className={locale === "en" ? "is-active" : ""}>EN</span>
          <span aria-hidden="true">/</span>
          <span className={locale === "de" ? "is-active" : ""}>DE</span>
        </button>
        <a className="button button--solid button--small" href={profile.mailto}>{t("hire")}</a>
        <button
          ref={menuButton}
          className="icon-button menu-button"
          type="button"
          aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22}/> : <Menu size={22}/>}
        </button>
      </div>
      <nav id="primary-navigation" className={menuOpen ? "navigation is-open" : "navigation"} aria-label={t("mainNavigation")}>
        {navigation.map(([, id], index) => <Link
          key={id}
          href={`/#${id}`}
          onClick={closeMenu}
          aria-current={id === active ? "true" : undefined}
        >{[t("home"), t("projects"), t("expertise"), t("experience"), t("skills"), t("education"), t("contact")][index]}</Link>)}
      </nav>
    </div>
    <div className="topbar__progress" aria-hidden="true"/>
  </header>;
}
