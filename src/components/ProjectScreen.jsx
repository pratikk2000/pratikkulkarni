import React from "react";
import Image from "next/image";
import { useLanguage } from "../i18n/LanguageProvider";

const screens = {
  gintiai: ["/images/gintiLoginPage.png", 1917, 992],
  netraai: ["/images/NetraAILoginPage.png", 1911, 802],
  sentrixai: ["/images/sentrixaiLoginPage.png", 1911, 802],
  "cms-admin": ["/images/adminporalLoginPage.png", 1911, 802],
};

/** The sign-in screen of a work product. Academic projects have none. */
export default function ProjectScreen({ project, sizes }) {
  const { t } = useLanguage();
  const screen = screens[project.slug];
  if (!screen) return null;
  const [src, width, height] = screen;
  return <Image className="screen" src={src} width={width} height={height} sizes={sizes} alt={`${project.name}: ${t("signInScreen")}`}/>;
}
