"use client";

import React from "react";
import { academicProjects, products } from "../data/portfolio";
import ProjectCard from "./ProjectCard";
import { useLanguage } from "../i18n/LanguageProvider";

export default function ProjectsSection() {
  const { t } = useLanguage();
  return <section id="work" className="section">
    <div className="wrap">
      <div className="group-head">
        <h2>{t("professionalProjects")}</h2>
        <p>{t("projectNote")}</p>
      </div>
      <div className="projects">
        {products.map((project) => <ProjectCard key={project.slug} project={project}/>)}
      </div>

      <div className="group-head">
        <h2>{t("personalProjects")}</h2>
      </div>
      <div className="projects projects--academic">
        {academicProjects.map((project) => <ProjectCard key={project.slug} project={project}/>)}
      </div>
    </div>
  </section>;
}
