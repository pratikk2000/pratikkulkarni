import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { profile, projects } from "../data/portfolio";
import Footer from "./Footer";
import Header from "./Header";
import ProjectVisual from "./ProjectVisual";

export default function CaseStudy({ project }) {
  const { name, formalName, signal, category, kind, period, summary, contribution, details, stack, demo } = project;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header current="work"/>
    <main id="main" tabIndex={-1} className="study">
      <div className="wrap">
        <Link className="text-link" href="/#work"><ArrowLeft size={17}/> All projects</Link>
        <header className="study__head">
          <p className="label">{category}</p>
          <h1>{name}</h1>
          {formalName && <p className="project__formal">{formalName}</p>}
          <p className="study__summary">{summary}</p>
          {demo && <a className="button" href={demo} target="_blank" rel="noreferrer">Live Demo <ArrowUpRight size={18}/></a>}
        </header>

        <div className="study__grid">
          <div className="study__body">
            <figure>
              <ProjectVisual project={project}/>
              <figcaption>{signal
                ? "Interactive illustration with simulated data, not a product screenshot."
                : "Simplified diagram of the project."}</figcaption>
            </figure>
            <section>
              <h2>{signal ? "My role and contribution" : "Focus and contribution"}</h2>
              <p>{contribution}</p>
            </section>
            <section>
              <h2>{signal ? "Areas of work" : "Scope"}</h2>
              <ul className="checks">{details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </section>
          </div>
          <aside className="card study__facts" aria-label="Project facts">
            <dl>
              <div><dt>Type</dt><dd>{signal ? "Professional project" : kind}</dd></div>
              {signal && <div><dt>Company</dt><dd>Integrated Active Monitoring Pvt. Ltd.</dd></div>}
              {period && <div><dt>Period</dt><dd>{period}</dd></div>}
              <div><dt>Tools and practices</dt><dd><ul className="tags">{stack.map((item) => <li key={item}>{item}</li>)}</ul></dd></div>
            </dl>
          </aside>
        </div>

        <nav className="study__next" aria-label="More">
          <Link className="text-link" href={`/projects/${next.slug}`}>Next project: {next.name} <ArrowRight size={17}/></Link>
          <a className="button button--solid" href={profile.mailto}>Contact Me</a>
        </nav>
      </div>
    </main>
    <Footer/>
  </>;
}
