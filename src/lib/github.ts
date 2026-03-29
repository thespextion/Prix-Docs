import type { GitHubRepo, GitHubRelease } from "@/types";

const REPO_URL = "https://api.github.com/repos/thespextion/Prix";

export async function fetchRepoData(): Promise<GitHubRepo | null> {
  try {
    const res = await fetch(REPO_URL, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function fetchLatestRelease(): Promise<GitHubRelease | null> {
  try {
    const res = await fetch(`${REPO_URL}/releases/latest`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}
