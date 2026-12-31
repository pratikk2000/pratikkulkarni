"use client";

import React from "react";
import AchievementsSection from "./components/AchievementsSection";
import CapabilitiesSection from "./components/CapabilitiesSection";
import ContactSection from "./components/ContactSection";
import EducationSection from "./components/EducationSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import HighlightsSection from "./components/HighlightsSection";
import LeadershipSection from "./components/LeadershipSection";
import ProjectsSection from "./components/ProjectsSection";
import SectionGuide from "./components/SectionGuide";
import ToolkitSection from "./components/ToolkitSection";
import { usePageTitle } from "./hooks/usePageTitle";
import { useLanguage } from "./i18n/LanguageProvider";

export default function App() {
  const { t } = useLanguage();
  usePageTitle("Pratik Kulkarni — Senior Full-Stack Developer", "Pratik Kulkarni — Senior Full-Stack-Entwickler");
  return <>
    <a className="skip-link" href="#main">{t("skip")}</a>
    <Header/>
    <main id="main" tabIndex={-1}>
      <HeroSection/>
      <HighlightsSection/>
      <ProjectsSection/>
      <CapabilitiesSection/>
      <LeadershipSection/>
      <ToolkitSection/>
      <EducationSection/>
      <AchievementsSection/>
      <ContactSection/>
    </main>
    <Footer/>
    <SectionGuide/>
  </>;
}
