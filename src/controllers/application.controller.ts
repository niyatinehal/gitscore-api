import { Response } from "express";
import { Application } from "../models/Application";
import { Company } from "../models/Company";
import { AuthRequest } from "../middleware/auth";

export async function createApplication(req: AuthRequest, res: Response): Promise<void> {
  const { companyId, roleTitle, coverNote } = req.body as {
    companyId?: string;
    roleTitle?: string;
    coverNote?: string;
  };

  if (!companyId || !roleTitle) {
    res.status(400).json({ error: "companyId and roleTitle are required" });
    return;
  }

  const company = await Company.findById(companyId);
  if (!company) {
    res.status(404).json({ error: "Company not found" });
    return;
  }

  const existing = await Application.findOne({ userId: req.userId, companyId, roleTitle });
  if (existing) {
    res.status(409).json({ error: "You already applied for this role" });
    return;
  }

  const application = await Application.create({
    userId: req.userId,
    companyId,
    roleTitle,
    coverNote: coverNote ?? "",
  });

  res.status(201).json(application);
}

export async function getMyApplications(req: AuthRequest, res: Response): Promise<void> {
  const applications = await Application.find({ userId: req.userId })
    .populate("companyId", "name industry logo")
    .sort({ appliedAt: -1 });

  res.json(applications);
}
