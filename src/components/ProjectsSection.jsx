import React from "react";
import { academicProjects, products } from "../data/portfolio";
import ProjectCard from "./ProjectCard";

export default function ProjectsSection() {
  return <section id="work" className="section">
    <div className="wrap">
      <div className="group-head">
        <h2>Professional projects</h2>
        <p>Confidential details are kept high-level. The panels are interactive illustrations with simulated data, not product screenshots.</p>
      </div>
      <div className="projects">
        {products.map((project) => <ProjectCard key={project.slug} project={project}/>)}
      </div>

      <div className="group-head">
        <h2>Personal and academic projects</h2>
      </div>
      <div className="projects projects--three">
        {academicProjects.map((project) => <ProjectCard key={project.slug} project={project}/>)}
      </div>
    </div>
  </section>;
}
