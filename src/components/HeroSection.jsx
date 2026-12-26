import React from "react";
import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { profile } from "../data/portfolio";

export default function HeroSection() {
  return <section className="hero" id="home">
    <div className="wrap hero__grid">
      <div className="hero__copy">
        <p className="label">Senior Full Stack Developer</p>
        <h1>Building software that solves real problems.</h1>
        <p className="hero__intro">I’m {profile.name}, a full-stack developer with 3+ years building products from technical planning through production: web applications, real-time platforms, and the APIs, services and devices they depend on.</p>
        <div className="actions">
          <a className="button button--solid" href="#work">View Projects <ArrowRight size={18}/></a>
          <a className="button" href="/Resume.pdf" target="_blank" rel="noreferrer"><Download size={18}/> Download Resume</a>
        </div>
      </div>
      <div className="hero__photo">
        <Image src="/images/pratik-kulkarni.jpeg" alt="Pratik Kulkarni" width={400} height={400} sizes="(max-width: 860px) 300px, 400px" preload fetchPriority="high"/>
      </div>
    </div>
  </section>;
}
