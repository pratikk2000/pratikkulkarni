"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { technologies } from "../data/portfolio";
import ProjectVisual from "./ProjectVisual";
import { useLanguage } from "../i18n/LanguageProvider";
import { deProjects } from "../i18n/translations";

export default function ProjectCard({ project }) {
  const { locale, t, term } = useLanguage();
  const localized = locale === "de" ? { ...project, ...deProjects[project.slug] } : project;
  const { name, formalName, slug, signal, category, kind, summary, contribution, demo } = localized;
  return <article className="card project" id={signal ?? slug}>
    <ProjectVisual project={project}/>
    <div className="project__copy">
      <p className="project__category">{signal ? category : `${category} · ${kind}`}</p>
      <h3>{name}</h3>
      {formalName && <p className="project__formal">{formalName}</p>}
      <p>{summary}</p>
      <div className="project__role">
        <h4>{signal ? t("roleContribution") : t("focusContribution")}</h4>
        <p>{contribution}</p>
      </div>
      <ul className="tags" aria-label={t("technologies")}>
        {technologies(project).map((item) => <li key={item}>{term(item)}</li>)}
      </ul>
      <div className="project__links">
        <Link href={`/projects/${slug}`} aria-label={`${t("viewCaseStudy")}: ${name}`}>{t("viewCaseStudy")} <ArrowRight size={17}/></Link>
        {demo && <a href={demo} target="_blank" rel="noreferrer" aria-label={`${t("liveDemo")}: ${name}`}>{t("liveDemo")} <ArrowUpRight size={17}/></a>}
      </div>
    </div>
  </article>;
}
