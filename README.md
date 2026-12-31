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
| Technology side of the expertise section (the management side is in `portfolio.js`) | `src/components/CapabilitiesSection.jsx` |
| Case study text (English and German), device counts, reports and technology layers | `src/data/caseStudies.js` |
| Interface text and German translations | `src/i18n/translations.js` |
| Project logos, sign-in screens | `src/components/ProjectLogo.jsx`, `src/components/ProjectScreen.jsx`, files in `public/images/` |
| College, university and board logos | `logos` under `education` in `src/data/portfolio.js` |
| LinkedIn and Gmail logos and links | `src/components/BrandIcons.jsx`, `src/components/ContactSection.jsx` |
| Colours, type and layout | `src/styles.css` (tokens at the top) |
| Project card and case study page | `src/components/ProjectCard.jsx`, `src/components/CaseStudy.jsx` |
| Animated steps and illustrations in the case studies | `src/components/SystemFlow.jsx`, `src/components/visuals/` |
| Page metadata, social image, icons | `app/` |
| Logo | `src/components/Logo.jsx`; keep `app/icon.svg`, `app/favicon.ico` and `app/apple-icon.png` the same |
| Resume | `public/Resume.pdf` |

The pictures of the work products show their sign-in pages only. The illustrations use simulated data.

Do not add the internal project READMEs or reports to this repository: they hold company and personal contact details. Git and Docker ignore them in the root folder as a safeguard.

Every project in `portfolio.js` gets a card and a case study at `/projects/<slug>`. A project with a `signal` is professional, and the signal picks its illustration in `ProjectVisual.jsx`. A project without one is academic and needs a `flow` for its diagram. Each project also needs a logo in `ProjectLogo.jsx` and an entry in `caseStudies.js`; a professional one needs a picture in `ProjectScreen.jsx`. Add `demo: "https://..."` to show a Live Demo link. To make a tool light up in the skills section, use the same name in the project's `stack` and in `skillGroups`.

## Deploy

**Vercel:** import the repository. The production domain is picked up automatically.

**Anywhere else:** set `NEXT_PUBLIC_SITE_URL` when building. Without it, the sitemap, canonical link and social image point to localhost.

```bash
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://example.com -t portfolio .
docker run -p 3000:3000 portfolio
```
