import { Request, Response } from "express";
import { User } from "../models/User";
import { generateToken, AuthRequest } from "../middleware/auth";
import { exchangeCodeForToken, fetchGitHubUser } from "../services/github.service";

export async function githubAuth(req: Request, res: Response): Promise<void> {
  const { code } = req.body as { code?: string };

  if (!code) {
    res.status(400).json({ error: "GitHub code is required" });
    return;
  }

  try {
    const accessToken = await exchangeCodeForToken(code);
    const ghUser = await fetchGitHubUser(accessToken);

    let user = await User.findOne({ githubId: String(ghUser.id) });
    if (!user) {
      user = await User.create({
        githubId: String(ghUser.id),
        username: ghUser.login,
        displayName: ghUser.name ?? ghUser.login,
        avatarUrl: ghUser.avatar_url,
        bio: ghUser.bio ?? "",
        email: ghUser.email ?? "",
        githubToken: accessToken,
      });
    } else {
      // Refresh the stored token on each login
      user.githubToken = accessToken;
      await user.save();
    }

    const token = generateToken(String(user._id));
    res.json({ token, user });
  } catch (err) {
    console.error("Auth error:", err);
    res.status(500).json({ error: "Authentication failed" });
  }
}

export async function getMe(req: AuthRequest, res: Response): Promise<void> {
  const user = await User.findById(req.userId);
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  res.json(user);
}
