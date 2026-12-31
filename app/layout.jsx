import { Libre_Franklin } from "next/font/google";
import { profile } from "../src/data/portfolio";
import { siteUrl } from "../src/data/site";
import { LanguageProvider } from "../src/i18n/LanguageProvider";
import "../src/styles.css";

const franklin = Libre_Franklin({ subsets: ["latin"], variable: "--font-franklin" });

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pratik Kulkarni — Senior Full-Stack Developer",
    template: "%s | Pratik Kulkarni",
  },
  description:
    "Pratik Kulkarni is a Senior Full-Stack Developer in Pune who builds React, FastAPI and IoT products and leads a team of 15.",
  keywords: [
    "Pratik Kulkarni",
    "Senior Full-Stack Developer",
    "Forward Deployed Engineer",
    "React Developer",
    "FastAPI Developer",
    "Pune Developer",
  ],
  alternates: { canonical: "/" },
  authors: [{ name: "Pratik Kulkarni" }],
  creator: "Pratik Kulkarni",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title: "Pratik Kulkarni — Senior Full-Stack Developer",
    description:
      "Full-stack engineering, IoT integrations and team management: building software and leading the team behind it.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pratik Kulkarni — Senior Full-Stack Developer",
    description: "Full-stack engineering and team management: building software and leading the team behind it.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Pratik Kulkarni",
  jobTitle: "Senior Full-Stack Developer",
  email: `mailto:${profile.email}`,
  url: siteUrl,
  image: new URL("/images/pratik-kulkarni.png", siteUrl).href,
  worksFor: { "@type": "Organization", name: "Integrated Active Monitoring Pvt. Ltd." },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  sameAs: [profile.linkedin],
};

// Refreshing the home page starts at the top, instead of the last section visited. The browser
// restores the old position around the load event, so this goes back to the top until shortly
// after it, or until the visitor starts scrolling. Shared links such as /#work are not affected.
const startAtTop = `if (location.pathname === "/" && performance.getEntriesByType("navigation")[0]?.type === "reload") {
  if (location.hash) history.replaceState(history.state, "", "/" + location.search);
  const top = () => scrollTo({ top: 0, behavior: "instant" });
  const stop = () => removeEventListener("scroll", top);
  addEventListener("scroll", top);
  ["wheel", "touchstart", "pointerdown", "keydown"].forEach((type) => addEventListener(type, stop, { once: true, passive: true }));
  addEventListener("load", () => { top(); setTimeout(stop, 300); }, { once: true });
}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={franklin.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      {/* Browser extensions add attributes to these tags before React starts; that is not a bug here. */}
      <head suppressHydrationWarning/>
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: startAtTop }}/>
        <LanguageProvider>{children}</LanguageProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
