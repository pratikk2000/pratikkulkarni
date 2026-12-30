import React from "react";
import Image from "next/image";

const images = {
  gintiai: { src: "/images/logos/ginti.png", width: 276, height: 160, alt: "Ginti", ground: "#f5f7f9" },
  sentrixai: { src: "/images/logos/sentrix.png", width: 620, height: 192, alt: "Sentrix AI", ground: "#0a0a0a" },
  // These two products carry the company's logo.
  netraai: { src: "/images/logos/iam.png", width: 352, height: 250, alt: "Integrated Active Monitoring", ground: "#ffffff" },
  "cms-admin": { src: "/images/logos/iam.png", width: 352, height: 250, alt: "Integrated Active Monitoring", ground: "#ffffff" },
};

// Original marks drawn for the academic projects.
const marks = {
  yourhelp: <>
    <path d="M6 23 24 8l18 15v17a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2Z" fill="#b3265e"/>
    <path d="M24 36.500c-6-4.200-9-7.300-9-10.900 0-2.700 2-4.600 4.500-4.600 1.900 0 3.500 1 4.500 2.700 1-1.700 2.600-2.700 4.500-2.700 2.500 0 4.500 1.900 4.500 4.600 0 3.600-3 6.700-9 10.900Z" fill="#fff"/>
  </>,
  bloodconnect: <>
    <path d="M24 4c7 9.500 13.500 16.500 13.500 25a13.500 13.500 0 0 1-27 0C10.500 20.500 17 13.500 24 4Z" fill="#b3201f"/>
    <path d="M24 21v8m0 0-6 5m6-5 6 5" fill="none" stroke="#fff" strokeWidth="2.200"/>
    <g fill="#fff"><circle cx="24" cy="20" r="3"/><circle cx="17.500" cy="34.500" r="3"/><circle cx="30.500" cy="34.500" r="3"/></g>
  </>,
  "social-media-impact": <>
    <path d="M7 7h34a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H23l-9 8v-8H7a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3Z" fill="#24527a"/>
    <path d="M14 28v-6m7 6V16m7 12v-9m7 9V13" fill="none" stroke="#fff" strokeWidth="3.600"/>
  </>,
};

export default function ProjectLogo({ slug }) {
  const image = images[slug];
  if (image) {
    const { ground, ...props } = image;
    return <span className="logo-tile" style={{ background: ground }}><Image {...props} sizes="200px"/></span>;
  }
  return <svg className="logo-mark" viewBox="0 0 48 48" width="60" height="60" aria-hidden="true">{marks[slug]}</svg>;
}
