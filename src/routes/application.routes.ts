import { Router } from "express";
import { createApplication, getMyApplications } from "../controllers/application.controller";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.post("/", authMiddleware, createApplication);
router.get("/me", authMiddleware, getMyApplications);

export default router;
