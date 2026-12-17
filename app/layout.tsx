import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { profile } from "@/data/profile";
import "./globals.css";

const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap", weight: ["500", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://sujal-patel.vercel.app"), // TODO: change after deploying to Vercel
  title: `${profile.name} — AI/ML · Data · Full-Stack · Mobile | B.Tech CSE '28`,
  description:
    "Portfolio of Sujal Patel, B.Tech Computer Science '28 (Karnavati University), building in AI/ML, Data Analytics, Full-Stack and Mobile Apps. Open to internships.",
  keywords: ["Sujal Patel", "AI/ML", "Data Analyst", "Full-Stack Developer", "Flutter", "Karnavati University", "Internship"],
  authors: [{ name: profile.name, url: profile.socials.github }],
  openGraph: {
    title: `${profile.name} — AI/ML · Data · Full-Stack · Mobile`,
    description: profile.headline,
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: `${profile.name} — Portfolio`, description: profile.headline },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.socials.github,
  image: profile.avatarUrl,
  // Email intentionally omitted from structured data — it lives behind the
  // click-to-reveal button on the site to reduce spam scraping.
  address: { "@type": "PostalAddress", addressLocality: "Gujarat", addressCountry: "IN" },
  alumniOf: profile.university,
  sameAs: [profile.socials.github, profile.socials.linkedin, profile.socials.instagram],
  knowsAbout: [...profile.roles, "Python", "Java", "C++", "OOP", "Next.js", "Flutter", "Dart"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${body.variable} ${display.variable}`}>
      <body className="font-body antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
