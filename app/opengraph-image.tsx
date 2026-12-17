import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name} — AI/ML · Data · Full-Stack · Mobile`;

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 72, background: "linear-gradient(135deg,#07070d,#1b1035 55%,#04202b)", color: "#fff", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 4, color: "#22d3ee", textTransform: "uppercase" }}>B.Tech CSE '28 · Gujarat, India</div>
        <div style={{ display: "flex", fontSize: 96, fontWeight: 800, marginTop: 18 }}>{profile.name}</div>
        <div style={{ display: "flex", fontSize: 40, marginTop: 14, color: "#c4b5fd" }}>AI/ML · Data Analytics · Full-Stack · Mobile</div>
        <div style={{ display: "flex", fontSize: 26, marginTop: 26, color: "#a1a1aa" }}>Open to Internships — {profile.socials.github.replace("https://", "")}</div>
      </div>
    ),
    { ...size }
  );
}
