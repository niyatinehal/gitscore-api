import { Router } from "express";
import {
  createApplication,
  getMyApplications,
  listCompanyApplications,
  getApplicationForCompany,
  updateApplicationStatus,
  cancelApplication,
} from "../controllers/application.controller";
import { authMiddleware } from "../middleware/auth";
import { companyAuthMiddleware } from "../middleware/companyAuth";

const router = Router();

router.post("/", authMiddleware, createApplication);
router.get("/me", authMiddleware, getMyApplications);
router.delete("/:id", authMiddleware, cancelApplication);

router.get("/company", companyAuthMiddleware, listCompanyApplications);
router.get("/:id", companyAuthMiddleware, getApplicationForCompany);
router.patch("/:id/status", companyAuthMiddleware, updateApplicationStatus);

export default router;
