import { Response } from "express";
import { Application, ApplicationStatus } from "../models/Application";
import { Company } from "../models/Company";
import { AuthRequest } from "../middleware/auth";
import { CompanyAuthRequest } from "../middleware/companyAuth";

const ALLOWED_STATUSES: ApplicationStatus[] = [
  "pending",
  "reviewed",
  "interview",
  "rejected",
  "accepted",
];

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

export async function listCompanyApplications(
  req: CompanyAuthRequest,
  res: Response
): Promise<void> {
  const { status, roleTitle, limit = "20", page = "1" } = req.query as Record<
    string,
    string
  >;

  const filter: Record<string, unknown> = { companyId: req.companyId };
  if (status) filter.status = status;
  if (roleTitle) filter.roleTitle = roleTitle;

  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.min(50, Math.max(1, Number(limit)));

  const [applications, total] = await Promise.all([
    Application.find(filter)
      .populate("userId", "username displayName avatarUrl gitScore languages")
      .sort({ appliedAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    Application.countDocuments(filter),
  ]);

  res.json({
    applications,
    total,
    page: pageNum,
    totalPages: Math.ceil(total / limitNum),
  });
}

export async function getApplicationForCompany(
  req: CompanyAuthRequest,
  res: Response
): Promise<void> {
  const application = await Application.findById(req.params.id).populate(
    "userId",
    "username displayName avatarUrl gitScore languages bio linkedinUrl"
  );
  if (!application || String(application.companyId) !== req.companyId) {
    res.status(404).json({ error: "Application not found" });
    return;
  }
  res.json(application);
}

export async function updateApplicationStatus(
  req: CompanyAuthRequest,
  res: Response
): Promise<void> {
  const { status } = req.body as { status?: ApplicationStatus };
  if (!status || !ALLOWED_STATUSES.includes(status)) {
    res.status(400).json({ error: "Invalid status" });
    return;
  }

  const application = await Application.findById(req.params.id);
  if (!application || String(application.companyId) !== req.companyId) {
    res.status(404).json({ error: "Application not found" });
    return;
  }

  application.status = status;
  await application.save();
  res.json(application);
}

export async function cancelApplication(
  req: AuthRequest,
  res: Response
): Promise<void> {
  const application = await Application.findById(req.params.id);
  if (!application || String(application.userId) !== req.userId) {
    res.status(404).json({ error: "Application not found" });
    return;
  }

  await application.deleteOne();
  res.status(204).end();
}
