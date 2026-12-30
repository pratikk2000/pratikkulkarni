"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { caseStudies } from "../data/caseStudies";
import { technologies } from "../data/portfolio";
import ProjectLogo from "./ProjectLogo";
import ProjectScreen from "./ProjectScreen";
import ScaleFigures from "./ScaleFigures";
import { useLanguage } from "../i18n/LanguageProvider";
import { deProjects } from "../i18n/translations";

export default function ProjectCard({ project }) {
  const { locale, t, term } = useLanguage();
  const localized = locale === "de" ? { ...project, ...deProjects[project.slug] } : project;
  const { name, formalName, slug, signal, category, kind, summary, contribution, demo } = localized;
  const { scale, points } = caseStudies[slug][locale];
  return <article className={signal ? "project" : "project project--academic"} id={signal ?? slug}>
    {signal && <Link className="project__screen" href={`/projects/${slug}`} tabIndex={-1} aria-hidden="true">
      <ProjectScreen project={project} sizes="(max-width: 960px) 100vw, 680px"/>
    </Link>}
    <div className="project__intro">
      <ProjectLogo slug={slug}/>
      <h3>{name}</h3>
      <p className="project__category">{formalName ?? category}{!signal && `, ${kind}`}</p>
      <p>{summary}</p>
      <p className="project__tech"><span className="visually-hidden">{t("technologies")}: </span>{technologies(project).map(term).join(", ")}</p>
      {scale && <ScaleFigures items={scale}/>}
    </div>
    <div className="project__role">
      <h4>{signal ? t("roleContribution") : t("focusContribution")}</h4>
      <p>{contribution}</p>
      {points && <ul className="checks">{points.map((point) => <li key={point}>{point}</li>)}</ul>}
      <div className="project__links">
        <Link className="text-link" href={`/projects/${slug}`} aria-label={`${t("viewCaseStudy")}: ${name}`}>{t("viewCaseStudy")} <ArrowRight size={17}/></Link>
        {demo && <a className="text-link" href={demo} target="_blank" rel="noreferrer" aria-label={`${t("liveDemo")}: ${name}`}>{t("liveDemo")} <ArrowUpRight size={17}/></a>}
      </div>
    </div>
  </article>;
}
