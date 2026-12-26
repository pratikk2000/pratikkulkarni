"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navigation, profile } from "../data/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";

// Sections without a link of their own highlight the one before them.
const withoutLink = { highlights: "home", achievements: "education" };

/** `current` fixes the highlighted link on pages that are not the home page. */
export default function Header({ current }) {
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
    const desktop = window.matchMedia("(min-width: 1024px)");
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
      <Link className="wordmark" href="/#home" aria-label={`${profile.name}, home`} onClick={closeMenu}><span aria-hidden="true">PK</span><b>{profile.name}</b></Link>
      <div className="topbar__actions">
        <a className="button button--solid button--small" href={profile.mailto}>Hire Me</a>
        <button
          ref={menuButton}
          className="icon-button menu-button"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22}/> : <Menu size={22}/>}
        </button>
      </div>
      <nav id="primary-navigation" className={menuOpen ? "navigation is-open" : "navigation"} aria-label="Main">
        {navigation.map(([label, id]) => <Link
          key={label}
          href={`/#${id}`}
          onClick={closeMenu}
          aria-current={id === active ? "true" : undefined}
        >{label}</Link>)}
      </nav>
    </div>
    <div className="topbar__progress" aria-hidden="true"/>
  </header>;
}
