import {
  fallbackContributions,
  openSourceRepositories,
} from "@/data/open-source";
import { siteConfig } from "@/data/site";
import type { OpenSourceContribution } from "@/types/portfolio";

interface GitHubSearchIssueItem {
  number: number;
  title: string;
  html_url: string;
  closed_at?: string | null;
  pull_request?: {
    merged_at?: string | null;
  };
}

interface GitHubSearchResponse {
  total_count: number;
  items: GitHubSearchIssueItem[];
}

export interface OpenSourceSnapshot {
  source: "live" | "fallback";
  wikimediaCount: number;
  expensifyCount: number;
  totalMergedCount: number | null;
  contributions: OpenSourceContribution[];
}

const curatedByUrl = new Map(
  fallbackContributions.map((item) => [item.url, item])
);

async function fetchGitHubSearch(
  query: string,
  perPage: number
): Promise<GitHubSearchResponse | null> {
  const token = process.env.GITHUB_TOKEN?.trim();
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "rohit-verma-portfolio",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const url = `https://api.github.com/search/issues?q=${encodeURIComponent(query)}&per_page=${perPage}&sort=updated`;
    const response = await fetch(url, {
      headers,
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) return null;
    return (await response.json()) as GitHubSearchResponse;
  } catch {
    return null;
  }
}

function normalizePr(
  repo: string,
  repoUrl: string,
  item: GitHubSearchIssueItem,
  defaultTech: string[]
): OpenSourceContribution {
  const curated = curatedByUrl.get(item.html_url);
  if (curated) {
    return curated;
  }
  const mergedDate =
    item.pull_request?.merged_at?.slice(0, 10) ||
    item.closed_at?.slice(0, 10) ||
    "";
  return {
    id: `${repo.replace("/", "-")}-${item.number}`,
    repository: repo,
    repositoryUrl: repoUrl,
    prNumber: item.number,
    title: item.title,
    url: item.html_url,
    status: "Merged",
    mergedAt: mergedDate,
    summary:
      "Merged pull request submitted through public review and repository CI checks.",
    technologies: defaultTech,
  };
}

export async function getOpenSourceSnapshot(): Promise<OpenSourceSnapshot> {
  const username = siteConfig.social.githubUsername;
  const commonsRepo = openSourceRepositories[0];
  const expensifyRepo = openSourceRepositories[1];

  const [commonsRes, expensifyRes, totalRes] = await Promise.all([
    fetchGitHubSearch(
      `author:${username} type:pr is:merged repo:${commonsRepo.name}`,
      6
    ),
    fetchGitHubSearch(
      `author:${username} type:pr is:merged repo:${expensifyRepo.name}`,
      6
    ),
    fetchGitHubSearch(`author:${username} type:pr is:merged`, 1),
  ]);

  if (!commonsRes && !expensifyRes) {
    return {
      source: "fallback",
      wikimediaCount: commonsRepo.mergedCountFallback,
      expensifyCount: expensifyRepo.mergedCountFallback,
      totalMergedCount:
        commonsRepo.mergedCountFallback + expensifyRepo.mergedCountFallback,
      contributions: fallbackContributions,
    };
  }

  const commonsItems = commonsRes
    ? commonsRes.items.map((item) =>
        normalizePr(commonsRepo.name, commonsRepo.url, item, [
          "Android",
          "Kotlin",
          "Java",
        ])
      )
    : fallbackContributions.filter((c) => c.repository === commonsRepo.name);

  const expensifyItems = expensifyRes
    ? expensifyRes.items.map((item) =>
        normalizePr(expensifyRepo.name, expensifyRepo.url, item, [
          "React Native",
          "TypeScript",
        ])
      )
    : fallbackContributions.filter((c) => c.repository === expensifyRepo.name);

  // Interleave recent contributions from both repositories chronologically
  const combined = [...commonsItems, ...expensifyItems].sort((a, b) =>
    (b.mergedAt || "").localeCompare(a.mergedAt || "")
  );

  return {
    source: commonsRes || expensifyRes ? "live" : "fallback",
    wikimediaCount: commonsRes?.total_count ?? commonsRepo.mergedCountFallback,
    expensifyCount: expensifyRes?.total_count ?? expensifyRepo.mergedCountFallback,
    totalMergedCount: totalRes?.total_count ?? null,
    contributions: combined.slice(0, 12),
  };
}
