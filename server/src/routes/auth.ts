import { Router, Request, Response } from "express";
import { User } from "../models/User";
import { generateToken, authMiddleware, AuthRequest } from "../middleware/auth";

const router = Router();

// GitHub OAuth callback — exchange code for user data
router.post("/github", async (req: Request, res: Response) => {
  try {
    const { code } = req.body;
    if (!code) {
      return res.status(400).json({ error: "GitHub code is required" });
    }

    // Exchange code for access token
    const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
      }),
    });

    const tokenData = (await tokenRes.json()) as Record<string, string>;
    if (!tokenData.access_token) {
      return res.status(400).json({ error: "Failed to get GitHub token" });
    }

    // Fetch GitHub user profile
    const userRes = await fetch("https://api.github.com/user", {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    const ghUser = (await userRes.json()) as Record<string, string>;

    // Upsert user
    let user = await User.findOne({ githubId: String(ghUser.id) });
    if (!user) {
      user = await User.create({
        githubId: String(ghUser.id),
        username: ghUser.login,
        displayName: ghUser.name || ghUser.login,
        avatarUrl: ghUser.avatar_url,
        bio: ghUser.bio || "",
        email: ghUser.email || "",
      });
    }

    const token = generateToken(String(user._id));
    res.json({ token, user });
  } catch (err) {
    console.error("Auth error:", err);
    res.status(500).json({ error: "Authentication failed" });
  }
});

// Get current user
router.get("/me", authMiddleware, async (req: AuthRequest, res: Response) => {
  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
});

export default router;
