import { Router, Request, Response } from "express";
import { Company } from "../models/Company";

const router = Router();

// List companies with filters
router.get("/", async (req: Request, res: Response) => {
  const { industry, size, tech, limit = "20", page = "1" } = req.query;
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

  res.json({ companies, total, page: pageNum, totalPages: Math.ceil(total / limitNum) });
});

// Get single company
router.get("/:id", async (req: Request, res: Response) => {
  const company = await Company.findById(req.params.id);
  if (!company) return res.status(404).json({ error: "Company not found" });
  res.json(company);
});

export default router;
