import { Router } from "express";
import {
  listTests,
  getTest,
  createTest,
  updateTest,
  deleteTest,
  submitSolution,
  getMyResults,
  getResult,
} from "../controllers/test.controller";
import { authMiddleware } from "../middleware/auth";
import {
  companyAuthMiddleware,
  requireCompanyRole,
} from "../middleware/companyAuth";

const router = Router();

router.get("/", listTests);
router.get("/results/me", authMiddleware, getMyResults);
router.get("/results/:id", authMiddleware, getResult);

router.post(
  "/",
  companyAuthMiddleware,
  requireCompanyRole("admin", "recruiter"),
  createTest
);
router.patch(
  "/:id",
  companyAuthMiddleware,
  requireCompanyRole("admin", "recruiter"),
  updateTest
);
router.delete(
  "/:id",
  companyAuthMiddleware,
  requireCompanyRole("admin"),
  deleteTest
);

router.get("/:id", getTest);
router.post("/:id/submit", authMiddleware, submitSolution);

export default router;
