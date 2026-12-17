import type { MetadataRoute } from "next";

// TODO: update the base URL after deploying to Vercel.
const BASE = "https://sujal-patel.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${BASE}/sitemap.xml`,
    host: BASE,
  };
}
