import { Router, Response } from "express";
import { User } from "../models/User";
import { authMiddleware, AuthRequest } from "../middleware/auth";

const router = Router();

// Trigger score calculation for the authenticated user
router.post("/calculate", authMiddleware, async (req: AuthRequest, res: Response) => {
  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ error: "User not found" });

  // TODO: Replace with real GitHub API analysis
  // For now, generate a demo score based on mock metrics
  const metrics = {
    totalCommits: Math.floor(Math.random() * 2000) + 100,
    totalPRs: Math.floor(Math.random() * 500) + 20,
    codeReviews: Math.floor(Math.random() * 300) + 10,
    ossContributions: Math.floor(Math.random() * 100),
    repoCount: Math.floor(Math.random() * 50) + 5,
  };

  // Weighted score formula (0–100 scale)
  const score = Math.min(
    100,
    Math.round(
      metrics.totalCommits * 0.02 +
        metrics.totalPRs * 0.05 +
        metrics.codeReviews * 0.08 +
        metrics.ossContributions * 0.15 +
        metrics.repoCount * 0.3
    )
  );

  user.metrics = metrics;
  user.gitScore = score;
  user.languages = ["TypeScript", "JavaScript", "Python", "Go", "Rust"].slice(
    0,
    Math.floor(Math.random() * 4) + 1
  );
  user.topRepos = [
    { name: "awesome-project", stars: 120, language: "TypeScript", description: "A cool project" },
    { name: "cli-tool", stars: 45, language: "Go", description: "CLI utility" },
  ];
  await user.save();

  res.json({ gitScore: score, metrics, languages: user.languages });
});

export default router;
