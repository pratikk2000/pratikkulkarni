# Pratik Kulkarni: portfolio

A one-page portfolio built with Next.js (App Router) and React. No UI or animation libraries: the motion is CSS and SVG.

## Run locally

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run start
```

Google Fonts are downloaded at build time and served from the site itself, so the build needs internet access.

## Where things are

| What | Where |
| --- | --- |
| Projects, roles, skills, education, award, publication, certifications, contact links | `src/data/portfolio.js` |
| Section headings and introductions | The section's file in `src/components/` |
| Capability cards | `src/components/CapabilitiesSection.jsx` |
| Colours, type and layout | `src/styles.css` (tokens at the top) |
| Project card and case study page | `src/components/ProjectCard.jsx`, `src/components/CaseStudy.jsx` |
| Interactive project illustrations | `src/components/visuals/` |
| Page metadata, social image, icon | `app/` |
| Resume | `public/Resume.pdf` |

The project illustrations use simulated data. They are not product screenshots.

Every project in `portfolio.js` gets a card and a case study at `/projects/<slug>`. A project with a `signal` is professional, and the signal picks its illustration in `ProjectVisual.jsx`. A project without one is academic and needs a `flow` for its diagram. Add `demo: "https://..."` to show a Live Demo link. To make a tool light up under Technical skills, use the same name in the project's `stack` and in `skillGroups`.

## Deploy

**Vercel:** import the repository. The production domain is picked up automatically.

**Anywhere else:** set `NEXT_PUBLIC_SITE_URL` when building. Without it, the sitemap, canonical link and social image point to localhost.

```bash
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://example.com -t portfolio .
docker run -p 3000:3000 portfolio
```
