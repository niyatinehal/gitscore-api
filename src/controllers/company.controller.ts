import { Request, Response } from "express";
import { Company, CompanySize, IOpenRole } from "../models/Company";
import { CompanyAuthRequest } from "../middleware/companyAuth";

const COMPANY_SIZES: CompanySize[] = [
  "startup",
  "small",
  "medium",
  "large",
  "enterprise",
];

export async function listCompanies(req: Request, res: Response): Promise<void> {
  const { industry, size, tech, limit = "20", page = "1" } = req.query as Record<string, string>;

  const filter: Record<string, unknown> = {};
  if (industry) filter.industry = industry;
  if (size) filter.size = size;
  if (tech) filter.techStack = { $in: [tech] };

  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.min(50, Math.max(1, Number(limit)));

  const [companies, total] = await Promise.all([
    Company.find(filter)
      .sort({ name: 1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    Company.countDocuments(filter),
  ]);

  res.json({
    companies,
    total,
    page: pageNum,
    totalPages: Math.ceil(total / limitNum),
  });
}

export async function getCompany(req: Request, res: Response): Promise<void> {
  const company = await Company.findById(req.params.id);
  if (!company) {
    res.status(404).json({ error: "Company not found" });
    return;
  }
  res.json(company);
}

export async function createCompany(req: Request, res: Response): Promise<void> {
  const { name, industry, size, description, logo, website, techStack } =
    req.body as {
      name?: string;
      industry?: string;
      size?: CompanySize;
      description?: string;
      logo?: string;
      website?: string;
      techStack?: string[];
    };

  if (!name || !industry || !size) {
    res.status(400).json({ error: "name, industry, and size are required" });
    return;
  }

  if (!COMPANY_SIZES.includes(size)) {
    res.status(400).json({ error: "Invalid size" });
    return;
  }

  const company = await Company.create({
    name,
    industry,
    size,
    description: description ?? "",
    logo: logo ?? "",
    website: website ?? "",
    techStack: techStack ?? [],
  });

  res.status(201).json(company);
}

export async function updateCompany(
  req: CompanyAuthRequest,
  res: Response
): Promise<void> {
  if (req.companyId !== req.params.id) {
    res.status(403).json({ error: "Cannot edit another company" });
    return;
  }

  const updatable = [
    "name",
    "logo",
    "description",
    "industry",
    "size",
    "techStack",
    "website",
  ] as const;

  const updates: Record<string, unknown> = {};
  for (const field of updatable) {
    if (field in req.body) updates[field] = (req.body as Record<string, unknown>)[field];
  }

  if (updates.size && !COMPANY_SIZES.includes(updates.size as CompanySize)) {
    res.status(400).json({ error: "Invalid size" });
    return;
  }

  const company = await Company.findByIdAndUpdate(req.params.id, updates, {
    new: true,
  });
  if (!company) {
    res.status(404).json({ error: "Company not found" });
    return;
  }
  res.json(company);
}

export async function deleteCompany(
  req: CompanyAuthRequest,
  res: Response
): Promise<void> {
  if (req.companyId !== req.params.id) {
    res.status(403).json({ error: "Cannot delete another company" });
    return;
  }

  const company = await Company.findByIdAndDelete(req.params.id);
  if (!company) {
    res.status(404).json({ error: "Company not found" });
    return;
  }
  res.status(204).end();
}

export async function addOpenRole(
  req: CompanyAuthRequest,
  res: Response
): Promise<void> {
  if (req.companyId !== req.params.id) {
    res.status(403).json({ error: "Cannot modify another company" });
    return;
  }

  const { title, level, location, minScore, requiredStacks, isActive } =
    req.body as Partial<IOpenRole>;

  if (!title || !level || !location) {
    res.status(400).json({
      error: "title, level, and location are required",
    });
    return;
  }

  const company = await Company.findById(req.params.id);
  if (!company) {
    res.status(404).json({ error: "Company not found" });
    return;
  }

  company.openRoles.push({
    title,
    level,
    location,
    minScore: minScore ?? 0,
    requiredStacks: requiredStacks ?? [],
    isActive: isActive ?? true,
  } as IOpenRole);

  await company.save();
  res.status(201).json(company.openRoles[company.openRoles.length - 1]);
}

export async function updateOpenRole(
  req: CompanyAuthRequest,
  res: Response
): Promise<void> {
  if (req.companyId !== req.params.id) {
    res.status(403).json({ error: "Cannot modify another company" });
    return;
  }

  const company = await Company.findById(req.params.id);
  if (!company) {
    res.status(404).json({ error: "Company not found" });
    return;
  }

  const role = company.openRoles.id(String(req.params.roleId));
  if (!role) {
    res.status(404).json({ error: "Open role not found" });
    return;
  }

  const { title, level, location, minScore, requiredStacks, isActive } =
    req.body as Partial<IOpenRole>;

  if (title !== undefined) role.title = title;
  if (level !== undefined) role.level = level;
  if (location !== undefined) role.location = location;
  if (minScore !== undefined) role.minScore = minScore;
  if (requiredStacks !== undefined) role.requiredStacks = requiredStacks;
  if (isActive !== undefined) role.isActive = isActive;

  await company.save();
  res.json(role);
}

export async function deleteOpenRole(
  req: CompanyAuthRequest,
  res: Response
): Promise<void> {
  if (req.companyId !== req.params.id) {
    res.status(403).json({ error: "Cannot modify another company" });
    return;
  }

  const company = await Company.findById(req.params.id);
  if (!company) {
    res.status(404).json({ error: "Company not found" });
    return;
  }

  const role = company.openRoles.id(String(req.params.roleId));
  if (!role) {
    res.status(404).json({ error: "Open role not found" });
    return;
  }

  role.deleteOne();
  await company.save();
  res.status(204).end();
}
