import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import Logo from "../src/components/Logo";

export const alt = "Pratik Kulkarni, Senior Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const photo = await readFile(join(process.cwd(), "public/images/pratik-kulkarni.png"), "base64");

  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", alignItems: "center", justifyContent: "space-between", paddingLeft: 72, background: "#fef7e8", color: "#17191a" }}>
      <div style={{ display: "flex", flexDirection: "column", width: 500 }}>
        <Logo size={72}/>
        <div style={{ marginTop: 32, fontSize: 26, lineHeight: 1.35, color: "#0f5c42" }}>Senior Full-Stack Developer</div>
        <div style={{ marginTop: 20, fontSize: 76, lineHeight: 1.1, letterSpacing: -2 }}>Pratik Kulkarni</div>
        <div style={{ marginTop: 26, fontSize: 34, lineHeight: 1.4, color: "#4a4f4c" }}>I build software and lead the team behind it.</div>
      </div>
      <img alt="" src={`data:image/png;base64,${photo}`} width={630} height={630}/>
    </div>,
    size,
  );
}
