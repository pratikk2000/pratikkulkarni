import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Pratik Kulkarni, Senior Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const photo = await readFile(join(process.cwd(), "public/images/pratik-kulkarni.jpeg"), "base64");

  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", alignItems: "center", justifyContent: "space-between", padding: "0 80px", background: "linear-gradient(135deg, #0C1422, #080D18)", color: "#F8FAFC" }}>
      <div style={{ display: "flex", flexDirection: "column", width: 600 }}>
        <div style={{ fontSize: 26, letterSpacing: 2, color: "#22D3EE" }}>Senior Full-Stack Developer</div>
        <div style={{ marginTop: 20, fontSize: 76, lineHeight: 1.1, letterSpacing: -2 }}>Pratik Kulkarni</div>
        <div style={{ marginTop: 26, fontSize: 34, lineHeight: 1.4, color: "#A1AAB8" }}>Building software that solves real problems.</div>
      </div>
      <div style={{ display: "flex", padding: 14, borderRadius: 24, border: "1px solid rgba(255,255,255,0.14)", background: "#101827" }}>
        <img alt="" src={`data:image/jpeg;base64,${photo}`} width={360} height={360} style={{ borderRadius: 14 }}/>
      </div>
    </div>,
    size,
  );
}
