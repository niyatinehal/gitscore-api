import { Router } from "express";
import {
  listCompanies,
  getCompany,
  createCompany,
  updateCompany,
  deleteCompany,
  addOpenRole,
  updateOpenRole,
  deleteOpenRole,
} from "../controllers/company.controller";
import {
  companyAuthMiddleware,
  requireCompanyRole,
} from "../middleware/companyAuth";

const router = Router();

router.get("/", listCompanies);
router.get("/:id", getCompany);

router.post("/", createCompany);

router.patch(
  "/:id",
  companyAuthMiddleware,
  requireCompanyRole("admin"),
  updateCompany
);
router.delete(
  "/:id",
  companyAuthMiddleware,
  requireCompanyRole("admin"),
  deleteCompany
);

router.post(
  "/:id/roles",
  companyAuthMiddleware,
  requireCompanyRole("admin", "recruiter"),
  addOpenRole
);
router.patch(
  "/:id/roles/:roleId",
  companyAuthMiddleware,
  requireCompanyRole("admin", "recruiter"),
  updateOpenRole
);
router.delete(
  "/:id/roles/:roleId",
  companyAuthMiddleware,
  requireCompanyRole("admin", "recruiter"),
  deleteOpenRole
);

export default router;
