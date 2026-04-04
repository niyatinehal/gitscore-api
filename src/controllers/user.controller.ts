import { Request, Response } from "express";
import { User } from "../models/User";

export async function getLeaderboard(_req: Request, res: Response): Promise<void> {
  const users = await User.find({ gitScore: { $gt: 0 } })
    .sort({ gitScore: -1 })
    .limit(50)
    .select("username displayName avatarUrl gitScore languages metrics");
  res.json(users);
}

export async function getProfile(req: Request, res: Response): Promise<void> {
  const user = await User.findOne({ username: req.params.username }).select("-email");
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  res.json(user);
}
