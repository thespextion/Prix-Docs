import { Star, GitFork, CircleDot, Tag } from "lucide-react";
import { fetchRepoData, fetchLatestRelease } from "@/lib/github";

export async function GitHubStats() {
  const [repo, release] = await Promise.all([
    fetchRepoData(),
    fetchLatestRelease(),
  ]);

  const stats = [
    { icon: Star, label: "Stars", value: repo?.stargazers_count ?? "—" },
    { icon: GitFork, label: "Forks", value: repo?.forks_count ?? "—" },
    { icon: CircleDot, label: "Issues", value: repo?.open_issues_count ?? "—" },
    { icon: Tag, label: "Latest", value: release?.tag_name ?? "—" },
  ];

  return (
    <section className="border-y border-border bg-card/50">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-8 px-6 py-6 md:gap-16">
        {stats.map((stat) => (
          <div key={stat.label} className="flex items-center gap-2 text-sm">
            <stat.icon className="h-4 w-4 text-accent" />
            <span className="text-text-muted">{stat.label}</span>
            <span className="font-semibold text-text-primary">{stat.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
