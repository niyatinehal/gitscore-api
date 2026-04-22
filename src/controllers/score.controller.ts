import { Response } from "express";
import { User } from "../models/User";
import { AuthRequest } from "../middleware/auth";
import { computeGitScore } from "../services/score.service";
import { deriveMockMetrics } from "../services/github.service";

/**
 * Trigger score calculation for the authenticated user.
 * Phase 1: uses mock metrics.
 * Phase 2: will call github.service to derive real metrics from the stored token.
 */
export async function calculateScore(req: AuthRequest, res: Response): Promise<void> {
  const user = await User.findById(req.userId).select("+githubToken");
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  // TODO (Phase 2): replace with real GitHub API analysis using user.githubToken
  const metrics = deriveMockMetrics();
  const score = computeGitScore(metrics);

  user.metrics = metrics;
  user.gitScore = score;
  user.languages = ["TypeScript", "JavaScript", "Python", "Go", "Rust"].slice(
    0,
    Math.floor(Math.random() * 4) + 1
  );
  user.topRepos = [
    { name: "awesome-project", stars: 120, language: "TypeScript", description: "A cool project", url: "https://github.com/example/awesome-project", forks: 15, isFork: false },
    { name: "cli-tool", stars: 45, language: "Go", description: "CLI utility", url: "https://github.com/example/cli-tool", forks: 3, isFork: false },
  ];
  await user.save();

  res.json({ gitScore: score, metrics, languages: user.languages });
}
