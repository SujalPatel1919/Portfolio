import { Github, FolderGit2, Users, UserPlus, ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { profile } from "@/data/profile";

interface GitHubUser {
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  avatar_url: string;
  html_url: string;
}

/** Server component: fetches live stats from the GitHub API (revalidates hourly), with an honest fallback. */
async function getGitHubUser(): Promise<GitHubUser | null> {
  try {
    const res = await fetch(`https://api.github.com/users/${profile.socials.githubUsername}`, {
      headers: { "User-Agent": "sujal-patel-portfolio", Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    return (await res.json()) as GitHubUser;
  } catch {
    return null;
  }
}

export default async function GitHubStats() {
  const user = await getGitHubUser();
  const year = user ? new Date(user.created_at).getFullYear() : null;

  const cards = [
    { icon: FolderGit2, label: "Public repositories", value: user?.public_repos },
    { icon: Users, label: "Followers", value: user?.followers },
    { icon: UserPlus, label: "Following", value: user?.following },
    { icon: Github, label: "On GitHub since", value: year },
  ];

  return (
    <section aria-label="GitHub statistics" className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="GitHub"
          title="Building in public"
          blurb="Live numbers straight from the GitHub API. They start small — every project shipped in the Projects section above pushes them up."
        />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.07}>
              <div className="glass spotlight h-full rounded-3xl p-6 text-center">
                <c.icon className="mx-auto text-gold-deep dark:text-gold-light" size={24} />
                <p className="font-display mt-3 text-3xl font-bold">{c.value ?? "—"}</p>
                <p className="mt-1 text-xs font-semibold tracking-wide uppercase opacity-60">{c.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15}>
          <a href={profile.socials.github} target="_blank" rel="noreferrer"
            className="glass group mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition hover:scale-[1.03]">
            <Github size={17} /> @{profile.socials.githubUsername}
            <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          {!user && <p className="mt-3 text-sm opacity-60">Live stats couldn’t be loaded right now — visit the profile above to see them.</p>}
        </Reveal>
      </div>
    </section>
  );
}
