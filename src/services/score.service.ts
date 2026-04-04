import type { ScoreMetrics } from "../types";

/**
 * Weighted scoring formula that maps GitHub activity metrics to a 0–100 GitScore.
 *
 * Weights (Phase 1 defaults — tuned with real data in Phase 3):
 *   commits       0.02  — volume signal, diminishing returns
 *   PRs           0.05  — collaboration signal
 *   code reviews  0.08  — quality signal
 *   OSS contribs  0.15  — community signal
 *   repo count    0.30  — breadth signal
 */
export function computeGitScore(metrics: ScoreMetrics): number {
  const raw =
    metrics.totalCommits * 0.02 +
    metrics.totalPRs * 0.05 +
    metrics.codeReviews * 0.08 +
    metrics.ossContributions * 0.15 +
    metrics.repoCount * 0.3;

  return Math.min(100, Math.round(raw));
}

/**
 * Derive the primary languages from a list of repos.
 * Returns languages sorted by frequency, deduplicated.
 */
export function deriveLanguages(
  repos: Array<{ language: string }>
): string[] {
  const freq = new Map<string, number>();
  for (const repo of repos) {
    if (repo.language && repo.language !== "Unknown") {
      freq.set(repo.language, (freq.get(repo.language) ?? 0) + 1);
    }
  }
  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([lang]) => lang);
}
