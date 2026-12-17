import type { MetadataRoute } from "next";

// TODO: update the base URL after deploying to Vercel.
const BASE = "https://sujal-patel.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: BASE, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/resume`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];
}
