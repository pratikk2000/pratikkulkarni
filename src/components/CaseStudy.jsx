"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { caseStudies } from "../data/caseStudies";
import { projects } from "../data/portfolio";
import Footer from "./Footer";
import Header from "./Header";
import Pairs from "./Pairs";
import ProjectLogo from "./ProjectLogo";
import ProjectScreen from "./ProjectScreen";
import ProjectVisual from "./ProjectVisual";
import ScaleFigures from "./ScaleFigures";
import SystemFlow from "./SystemFlow";
import { usePageTitle } from "../hooks/usePageTitle";
import { useLanguage } from "../i18n/LanguageProvider";
import { deProjects } from "../i18n/translations";

export default function CaseStudy({ project }) {
  const { locale, t, term } = useLanguage();
  const localized = locale === "de" ? { ...project, ...deProjects[project.slug] } : project;
  const { name, formalName, slug, signal, category, kind, period, summary, contribution, details, demo } = localized;
  const { tech } = caseStudies[slug];
  const { problem, people, steps, features, team, scale, reports } = caseStudies[slug][locale];
  // `project` comes from the server page as a copy, so it has to be found by its slug.
  const next = projects[(projects.findIndex((item) => item.slug === slug) + 1) % projects.length];

  const nextName = (locale === "de" && deProjects[next.slug].name) || next.name;
  usePageTitle(`${project.name} case study | Pratik Kulkarni`, `Fallstudie: ${name} | Pratik Kulkarni`);

  return <>
    <a className="skip-link" href="#main">{t("skip")}</a>
    <Header current="work"/>
    <main id="main" tabIndex={-1} className="study">
      <div className="wrap">
        <Link className="text-link" href="/#work"><ArrowLeft size={17}/> {t("allProjects")}</Link>
        <header className="study__head">
          <div>
            <ProjectLogo slug={slug}/>
            <h1>{name}</h1>
            {formalName && <p className="study__formal">{formalName}</p>}
            <p className="study__summary">{summary}</p>
            {demo && <a className="button" href={demo} target="_blank" rel="noreferrer">{t("liveDemo")} <ArrowUpRight size={18}/></a>}
          </div>
          <dl className="study__facts" aria-label={t("projectFacts")}>
            <div><dt>{t("type")}</dt><dd>{signal ? t("professionalProject") : kind}</dd></div>
            <div><dt>{t("field")}</dt><dd>{category}</dd></div>
            {signal && <div><dt>{t("company")}</dt><dd>Integrated Active Monitoring Pvt. Ltd.</dd></div>}
            {period && <div><dt>{t("period")}</dt><dd>{period}</dd></div>}
          </dl>
        </header>
        <ProjectScreen project={project} sizes="(max-width: 1240px) 100vw, 1180px"/>
        {scale && <ScaleFigures items={scale}/>}

        <section className="study__section">
          <h2>{t("problem")}</h2>
          <div><p className="study__lead">{problem}</p></div>
        </section>

        <section className="study__flow">
          <h2>{t("howItWorks")}</h2>
          <SystemFlow steps={steps}/>
        </section>

        <section className="study__section">
          <div>
            <h2>{t("inMotion")}</h2>
            <p className="study__note">{signal ? t("interactiveNote") : t("diagramNote")}</p>
          </div>
          <ProjectVisual project={project}/>
        </section>

        {people && <section className="study__section">
          <h2>{t("whoUsesIt")}</h2>
          <Pairs items={people}/>
        </section>}

        {features && <section className="study__section">
          <h2>{t("whatItDoes")}</h2>
          <Pairs items={features}/>
        </section>}

        {reports && <section className="study__section">
          <h2>{t("reports")}</h2>
          <Pairs items={reports}/>
        </section>}

        <section className="study__section">
          <h2>{signal ? t("roleContribution") : t("focusContribution")}</h2>
          <div>
            <p>{contribution}</p>
            <ul className="checks">{details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            {team && <p>{team}</p>}
          </div>
        </section>

        <section className="study__section">
          <h2>{t("technologyByLayer")}</h2>
          <Pairs items={tech.map(([layer, items]) => [term(layer), items.map(term).join(", ")])}/>
        </section>

        <nav className="study__next" aria-label={t("more")}>
          <Link className="text-link" href={`/projects/${next.slug}`}>{t("nextProject")}: {nextName} <ArrowRight size={17}/></Link>
        </nav>
      </div>
    </main>
    <Footer/>
  </>;
}
