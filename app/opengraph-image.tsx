import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name} — AI/ML · Data · Full-Stack · Mobile`;

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 72, background: "linear-gradient(135deg,#171208,#2e2410 55%,#171208)", color: "#fbf3dc", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 4, color: "#e3c26a", textTransform: "uppercase" }}>B.Tech CSE '28 · Gujarat, India</div>
        <div style={{ display: "flex", fontSize: 96, fontWeight: 800, marginTop: 18 }}>{profile.name}</div>
        <div style={{ display: "flex", fontSize: 40, marginTop: 14, color: "#f2d57e" }}>AI/ML · Data Analytics · Full-Stack · Mobile</div>
        <div style={{ display: "flex", fontSize: 26, marginTop: 26, color: "#b3a27e" }}>Open to Internships — {profile.socials.github.replace("https://", "")}</div>
      </div>
    ),
    { ...size }
  );
}
