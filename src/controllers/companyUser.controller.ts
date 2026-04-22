import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { CompanyUser, CompanyUserRole } from "../models/CompanyUser";
import { Company } from "../models/Company";
import {
  CompanyAuthRequest,
  generateCompanyToken,
} from "../middleware/companyAuth";

const SALT_ROUNDS = 10;
const ALLOWED_ROLES: CompanyUserRole[] = ["admin", "recruiter", "viewer"];

export async function registerCompanyUser(req: Request, res: Response): Promise<void> {
  const { email, password, name, companyId, role } = req.body as {
    email?: string;
    password?: string;
    name?: string;
    companyId?: string;
    role?: CompanyUserRole;
  };

  if (!email || !password || !name || !companyId) {
    res.status(400).json({
      error: "email, password, name, and companyId are required",
    });
    return;
  }

  const company = await Company.findById(companyId);
  if (!company) {
    res.status(404).json({ error: "Company not found" });
    return;
  }

  const existing = await CompanyUser.findOne({ email: email.toLowerCase() });
  if (existing) {
    res.status(409).json({ error: "Email already registered" });
    return;
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const companyUserCount = await CompanyUser.countDocuments({ companyId });

  const created = await CompanyUser.create({
    email,
    passwordHash,
    name,
    companyId,
    role: role && ALLOWED_ROLES.includes(role)
      ? role
      : companyUserCount === 0
        ? "admin"
        : "recruiter",
  });

  const token = generateCompanyToken(
    String(created._id),
    String(created.companyId),
    created.role
  );

  const safe = created.toObject();
  delete (safe as { passwordHash?: string }).passwordHash;

  res.status(201).json({ token, user: safe });
}

export async function loginCompanyUser(req: Request, res: Response): Promise<void> {
  const { email, password } = req.body as { email?: string; password?: string };

  if (!email || !password) {
    res.status(400).json({ error: "email and password are required" });
    return;
  }

  const user = await CompanyUser.findOne({ email: email.toLowerCase() }).select(
    "+passwordHash"
  );
  if (!user || !user.isActive) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  user.lastLoginAt = new Date();
  await user.save();

  const token = generateCompanyToken(
    String(user._id),
    String(user.companyId),
    user.role
  );

  const safe = user.toObject();
  delete (safe as { passwordHash?: string }).passwordHash;

  res.json({ token, user: safe });
}

export async function getCompanyMe(
  req: CompanyAuthRequest,
  res: Response
): Promise<void> {
  const user = await CompanyUser.findById(req.companyUserId).populate(
    "companyId",
    "name industry logo"
  );
  if (!user) {
    res.status(404).json({ error: "Account not found" });
    return;
  }
  res.json(user);
}

export async function listCompanyUsers(
  req: CompanyAuthRequest,
  res: Response
): Promise<void> {
  const users = await CompanyUser.find({ companyId: req.companyId }).sort({
    createdAt: -1,
  });
  res.json(users);
}

export async function updateCompanyUser(
  req: CompanyAuthRequest,
  res: Response
): Promise<void> {
  const target = await CompanyUser.findById(req.params.id);
  if (!target || String(target.companyId) !== req.companyId) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  const { name, role, isActive } = req.body as {
    name?: string;
    role?: CompanyUserRole;
    isActive?: boolean;
  };

  const isSelf = String(target._id) === req.companyUserId;

  if (typeof name === "string") target.name = name;

  if (role !== undefined) {
    if (req.companyRole !== "admin") {
      res.status(403).json({ error: "Only admins can change roles" });
      return;
    }
    if (!ALLOWED_ROLES.includes(role)) {
      res.status(400).json({ error: "Invalid role" });
      return;
    }
    target.role = role;
  }

  if (isActive !== undefined) {
    if (req.companyRole !== "admin" || isSelf) {
      res.status(403).json({ error: "Cannot change own active flag" });
      return;
    }
    target.isActive = isActive;
  }

  await target.save();
  res.json(target);
}

export async function deleteCompanyUser(
  req: CompanyAuthRequest,
  res: Response
): Promise<void> {
  if (req.companyRole !== "admin") {
    res.status(403).json({ error: "Only admins can remove users" });
    return;
  }

  if (req.params.id === req.companyUserId) {
    res.status(400).json({ error: "Cannot remove yourself" });
    return;
  }

  const target = await CompanyUser.findById(req.params.id);
  if (!target || String(target.companyId) !== req.companyId) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  await target.deleteOne();
  res.status(204).end();
}
