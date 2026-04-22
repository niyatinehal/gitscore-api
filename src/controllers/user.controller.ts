import { Request, Response } from "express";
import { User } from "../models/User";
import { AuthRequest } from "../middleware/auth";

export async function getLeaderboard(_req: Request, res: Response): Promise<void> {
  const users = await User.find({ gitScore: { $gt: 0 } })
    .sort({ gitScore: -1 })
    .limit(50)
    .select("username displayName avatarUrl gitScore languages metrics");
  res.json(users);
}

export async function searchUsers(req: Request, res: Response): Promise<void> {
  const {
    q,
    language,
    stack,
    limit = "20",
    page = "1",
  } = req.query as Record<string, string>;

  const filter: Record<string, unknown> = {};
  if (language) filter.languages = { $in: [language] };
  if (stack) filter["techStackScores.stack"] = stack;
  if (q) {
    filter.$or = [
      { username: { $regex: q, $options: "i" } },
      { displayName: { $regex: q, $options: "i" } },
    ];
  }

  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.min(50, Math.max(1, Number(limit)));

  const [users, total] = await Promise.all([
    User.find(filter)
      .select("username displayName avatarUrl bio languages gitScore")
      .sort({ username: 1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    User.countDocuments(filter),
  ]);

  res.json({
    users,
    total,
    page: pageNum,
    totalPages: Math.ceil(total / limitNum),
  });
}

export async function getProfile(req: Request, res: Response): Promise<void> {
  const user = await User.findOne({ username: req.params.username }).select("-email");
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  res.json(user);
}

export async function updateMe(req: AuthRequest, res: Response): Promise<void> {
  const { displayName, bio, email, linkedinUrl, avatarUrl } = req.body as {
    displayName?: string;
    bio?: string;
    email?: string;
    linkedinUrl?: string;
    avatarUrl?: string;
  };

  const updates: Record<string, unknown> = {};
  if (displayName !== undefined) updates.displayName = displayName;
  if (bio !== undefined) updates.bio = bio;
  if (email !== undefined) updates.email = email;
  if (linkedinUrl !== undefined) updates.linkedinUrl = linkedinUrl;
  if (avatarUrl !== undefined) updates.avatarUrl = avatarUrl;

  const user = await User.findByIdAndUpdate(req.userId, updates, { new: true });
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  res.json(user);
}

export async function deleteMe(req: AuthRequest, res: Response): Promise<void> {
  const user = await User.findByIdAndDelete(req.userId);
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  res.status(204).end();
}
