import { Router, Response } from "express";
import { Application } from "../models/Application";
import { Company } from "../models/Company";
import { authMiddleware, AuthRequest } from "../middleware/auth";

const router = Router();

// Create application
router.post("/", authMiddleware, async (req: AuthRequest, res: Response) => {
  const { companyId, roleTitle, coverNote } = req.body;

  if (!companyId || !roleTitle) {
    return res.status(400).json({ error: "companyId and roleTitle are required" });
  }

  const company = await Company.findById(companyId);
  if (!company) return res.status(404).json({ error: "Company not found" });

  const existing = await Application.findOne({
    userId: req.userId,
    companyId,
    roleTitle,
  });
  if (existing) {
    return res.status(409).json({ error: "You already applied for this role" });
  }

  const application = await Application.create({
    userId: req.userId,
    companyId,
    roleTitle,
    coverNote: coverNote || "",
  });

  res.status(201).json(application);
});

// Get current user's applications
router.get("/me", authMiddleware, async (req: AuthRequest, res: Response) => {
  const applications = await Application.find({ userId: req.userId })
    .populate("companyId", "name industry logo")
    .sort({ appliedAt: -1 });
  res.json(applications);
});

export default router;
