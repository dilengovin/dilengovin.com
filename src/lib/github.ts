import { cacheLife } from "next/cache";

export const GITHUB_USER = "dilengovin";

export type RecentCommit = {
  repo: string;
  message: string;
  url: string;
  date: string;
  ago: string;
};

export type GitHubActivity = {
  commits: RecentCommit[];
  /** Relative "last pushed" time per repo pushed in the past year, e.g. { "dilengovin.com": "2 days ago" }. */
  pushedAgo: Record<string, string>;
};

type Repo = { name: string; fork: boolean; pushedAt: string };
type Commit = Omit<RecentCommit, "ago">;

const API = "https://api.github.com";
const REPOS_TO_SCAN = 3;
const COMMITS_TO_SHOW = 5;
const ONE_YEAR_MS = 365 * 24 * 3600 * 1000;

/**
 * Recent commits and last-pushed times from the public GitHub API, refreshed
 * hourly. Returns null if GitHub can't be reached, so callers can hide the UI.
 * Set GITHUB_TOKEN to raise the API rate limit (optional).
 */
export async function getGitHubActivity(): Promise<GitHubActivity | null> {
  "use cache";
  cacheLife("hours");

  try {
    const repos = parseRepos(
      await getJson(
        `/users/${GITHUB_USER}/repos?type=owner&sort=pushed&per_page=20`,
      ),
    );
    const active = repos.filter((repo) => !repo.fork).slice(0, REPOS_TO_SCAN);
    const commitLists = await Promise.all(
      active.map(async (repo) =>
        parseCommits(
          repo.name,
          await getJson(
            `/repos/${GITHUB_USER}/${repo.name}/commits?author=${GITHUB_USER}&per_page=${COMMITS_TO_SHOW}`,
          ),
        ),
      ),
    );

    const now = Date.now();
    const commits = commitLists
      .flat()
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, COMMITS_TO_SHOW)
      .map((commit) => ({ ...commit, ago: timeAgo(commit.date, now) }));
    // Only show freshness for recent work; "updated 6 years ago" helps no one.
    const pushedAgo = Object.fromEntries(
      repos
        .filter((repo) => now - Date.parse(repo.pushedAt) < ONE_YEAR_MS)
        .map((repo) => [repo.name, timeAgo(repo.pushedAt, now)]),
    );
    return { commits, pushedAgo };
  } catch (error) {
    console.error("GitHub activity unavailable:", error);
    return null;
  }
}

async function getJson(path: string): Promise<unknown> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API}${path}`, { headers });
  if (!res.ok) throw new Error(`GitHub ${res.status} for ${path}`);
  return res.json();
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function parseRepos(data: unknown): Repo[] {
  if (!Array.isArray(data)) return [];
  return data.flatMap((item) => {
    if (!isRecord(item)) return [];
    const { name, fork, pushed_at: pushedAt } = item;
    if (typeof name !== "string" || typeof pushedAt !== "string") return [];
    return [{ name, fork: fork === true, pushedAt }];
  });
}

export function parseCommits(repo: string, data: unknown): Commit[] {
  if (!Array.isArray(data)) return [];
  return data.flatMap((item) => {
    if (!isRecord(item) || !isRecord(item.commit)) return [];
    const { html_url: url } = item;
    const { message, author } = item.commit;
    const date = isRecord(author) ? author.date : undefined;
    if (
      typeof url !== "string" ||
      typeof message !== "string" ||
      typeof date !== "string"
    ) {
      return [];
    }
    const subject = message.split("\n")[0].trim();
    // Merge commits say nothing about the work itself.
    if (!subject || subject.startsWith("Merge ")) return [];
    return [{ repo, message: subject, url, date }];
  });
}

const units: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 365 * 24 * 3600],
  ["month", 30 * 24 * 3600],
  ["week", 7 * 24 * 3600],
  ["day", 24 * 3600],
  ["hour", 3600],
  ["minute", 60],
];
const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

/** "3 days ago", "last week", "just now". */
export function timeAgo(iso: string, now: number): string {
  const seconds = Math.round((Date.parse(iso) - now) / 1000);
  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) {
      return relative.format(Math.round(seconds / size), unit);
    }
  }
  return "just now";
}
