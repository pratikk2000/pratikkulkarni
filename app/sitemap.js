import { projects } from "../src/data/portfolio";
import { siteUrl } from "../src/data/site";

export default function sitemap() {
  const lastModified = new Date();
  return [
    { url: siteUrl, lastModified, changeFrequency: "monthly", priority: 1 },
    ...projects.map(({ slug }) => ({
      url: new URL(`/projects/${slug}`, siteUrl).href,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
  ];
}
