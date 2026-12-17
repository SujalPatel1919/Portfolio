import type { MetadataRoute } from "next";

const BASE = "https://portfolio-gamma-rosy-67.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: BASE, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/resume`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];
}
