import { Router, Request, Response } from "express";
import { User } from "../models/User";

const router = Router();

// Leaderboard — top developers by gitScore
router.get("/leaderboard", async (_req: Request, res: Response) => {
  const users = await User.find({ gitScore: { $gt: 0 } })
    .sort({ gitScore: -1 })
    .limit(50)
    .select("username displayName avatarUrl gitScore languages metrics");
  res.json(users);
});

// Get user profile by username
router.get("/:username", async (req: Request, res: Response) => {
  const user = await User.findOne({ username: req.params.username }).select("-email");
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
});

export default router;
