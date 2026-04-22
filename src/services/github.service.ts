import { env } from "../config/env";
import type { GitHubUserResponse, GitHubTokenResponse, TopRepo, ScoreMetrics } from "../types";

/**
 * Exchange a GitHub OAuth code for an access token.
 */
export async function exchangeCodeForToken(code: string): Promise<string> {
  const res = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code,
    }),
  });

  const data = (await res.json()) as GitHubTokenResponse;
  if (!data.access_token) {
    throw new Error(data.error_description || "Failed to obtain GitHub access token");
  }

  return data.access_token;
}

/**
 * Fetch the authenticated GitHub user's profile.
 */
export async function fetchGitHubUser(token: string): Promise<GitHubUserResponse> {
  const res = await fetch("https://api.github.com/user", {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
    },
  });

  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
  return res.json() as Promise<GitHubUserResponse>;
}

/**
 * Fetch the user's public repositories.
 * Phase 2: used to derive language breakdown, top repos, and repo count.
 */
export async function fetchGitHubRepos(
  username: string,
  token: string
): Promise<TopRepo[]> {
  const res = await fetch(
    `https://api.github.com/users/${username}/repos?per_page=100&sort=stargazers`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
      },
    }
  );

  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);

  const repos = (await res.json()) as Array<{
    name: string;
    stargazers_count: number;
    forks_count: number;
    language: string | null;
    description: string | null;
    html_url: string;
    fork: boolean;
  }>;

  return repos
    .filter((r) => !r.fork)
    .slice(0, 10)
    .map((r) => ({
      name: r.name,
      stars: r.stargazers_count,
      language: r.language ?? "Unknown",
      description: r.description ?? "",
      url: r.html_url,
      forks: r.forks_count,
      isFork: r.fork,
    }));
}

/**
 * Derive basic scoring metrics from GitHub data.
 * Phase 1 placeholder — returns mock metrics until full GitHub event analysis is wired.
 * TODO: replace with real commit/PR/review counts via GitHub Events API.
 */
export function deriveMockMetrics(): ScoreMetrics {
  return {
    totalCommits: Math.floor(Math.random() * 2000) + 100,
    totalPRs: Math.floor(Math.random() * 500) + 20,
    codeReviews: Math.floor(Math.random() * 300) + 10,
    ossContributions: Math.floor(Math.random() * 100),
    repoCount: Math.floor(Math.random() * 50) + 5,
  };
}
