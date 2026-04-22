import { Router } from "express";
import { githubAuth, getMe } from "../controllers/auth.controller";
import {
  registerCompanyUser,
  loginCompanyUser,
  getCompanyMe,
} from "../controllers/companyUser.controller";
import { authMiddleware } from "../middleware/auth";
import { companyAuthMiddleware } from "../middleware/companyAuth";

const router = Router();

router.post("/github", githubAuth);
router.get("/me", authMiddleware, getMe);

router.post("/company/register", registerCompanyUser);
router.post("/company/login", loginCompanyUser);
router.get("/company/me", companyAuthMiddleware, getCompanyMe);

export default router;
