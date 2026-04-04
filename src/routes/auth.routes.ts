import { Router } from "express";
import { githubAuth, getMe } from "../controllers/auth.controller";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.post("/github", githubAuth);
router.get("/me", authMiddleware, getMe);

export default router;
