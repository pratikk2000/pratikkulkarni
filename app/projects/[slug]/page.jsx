import { notFound } from "next/navigation";
import CaseStudy from "../../../src/components/CaseStudy";
import { projects } from "../../../src/data/portfolio";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  const title = `${project.name} case study`;
  const image = "/opengraph-image";
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/projects/${slug}` },
    // These replace the layout's versions completely, so the shared image has to be named again.
    openGraph: { type: "article", locale: "en_IN", url: `/projects/${slug}`, title, description: project.summary, images: [image] },
    twitter: { card: "summary_large_image", title, description: project.summary, images: [image] },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return <CaseStudy project={project}/>;
}
