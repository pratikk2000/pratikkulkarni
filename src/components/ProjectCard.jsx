import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { technologies } from "../data/portfolio";
import ProjectVisual from "./ProjectVisual";

export default function ProjectCard({ project }) {
  const { name, formalName, slug, signal, category, kind, summary, contribution, demo } = project;
  return <article className="card project" id={signal ?? slug}>
    <ProjectVisual project={project}/>
    <div className="project__copy">
      <p className="project__category">{signal ? category : `${category} · ${kind}`}</p>
      <h3>{name}</h3>
      {formalName && <p className="project__formal">{formalName}</p>}
      <p>{summary}</p>
      <div className="project__role">
        <h4>{signal ? "My role and contribution" : "Focus and contribution"}</h4>
        <p>{contribution}</p>
      </div>
      <ul className="tags" aria-label="Technologies used">
        {technologies(project).map((item) => <li key={item}>{item}</li>)}
      </ul>
      <div className="project__links">
        <Link href={`/projects/${slug}`} aria-label={`View case study: ${name}`}>View Case Study <ArrowRight size={17}/></Link>
        {demo && <a href={demo} target="_blank" rel="noreferrer" aria-label={`Live demo: ${name}`}>Live Demo <ArrowUpRight size={17}/></a>}
      </div>
    </div>
  </article>;
}
