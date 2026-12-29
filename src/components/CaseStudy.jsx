"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { profile, projects } from "../data/portfolio";
import Footer from "./Footer";
import Header from "./Header";
import ProjectVisual from "./ProjectVisual";
import { useLanguage } from "../i18n/LanguageProvider";
import { deProjects } from "../i18n/translations";

export default function CaseStudy({ project }) {
  const { locale, t, term } = useLanguage();
  const localized = locale === "de" ? { ...project, ...deProjects[project.slug] } : project;
  const { name, formalName, signal, category, kind, period, summary, contribution, details, stack, demo } = localized;
  // `project` comes from the server page as a copy, so it has to be found by its slug.
  const next = projects[(projects.findIndex(({ slug }) => slug === project.slug) + 1) % projects.length];

  return <>
    <a className="skip-link" href="#main">{t("skip")}</a>
    <Header current="work"/>
    <main id="main" tabIndex={-1} className="study">
      <div className="wrap">
        <Link className="text-link" href="/#work"><ArrowLeft size={17}/> {t("allProjects")}</Link>
        <header className="study__head">
          <p className="label">{category}</p>
          <h1>{name}</h1>
          {formalName && <p className="project__formal">{formalName}</p>}
          <p className="study__summary">{summary}</p>
          {demo && <a className="button" href={demo} target="_blank" rel="noreferrer">{t("liveDemo")} <ArrowUpRight size={18}/></a>}
        </header>

        <div className="study__grid">
          <div className="study__body">
            <figure>
              <ProjectVisual project={project}/>
              <figcaption>{signal
                ? t("interactiveNote")
                : t("diagramNote")}</figcaption>
            </figure>
            <section>
              <h2>{signal ? t("roleContribution") : t("focusContribution")}</h2>
              <p>{contribution}</p>
            </section>
            <section>
              <h2>{signal ? t("areasWork") : t("scope")}</h2>
              <ul className="checks">{details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </section>
          </div>
          <aside className="card study__facts" aria-label={t("projectFacts")}>
            <dl>
              <div><dt>{t("type")}</dt><dd>{signal ? t("professionalProject") : kind}</dd></div>
              {signal && <div><dt>{t("company")}</dt><dd>Integrated Active Monitoring Pvt. Ltd.</dd></div>}
              {period && <div><dt>{t("period")}</dt><dd>{period}</dd></div>}
              <div><dt>{t("tools")}</dt><dd><ul className="tags">{stack.map((item) => <li key={item}>{term(item)}</li>)}</ul></dd></div>
            </dl>
          </aside>
        </div>

        <nav className="study__next" aria-label={t("more")}>
          <Link className="text-link" href={`/projects/${next.slug}`}>{t("nextProject")}: {next.name} <ArrowRight size={17}/></Link>
          <a className="button button--solid" href={profile.mailto}>{t("contactMe")}</a>
        </nav>
      </div>
    </main>
    <Footer/>
  </>;
}
