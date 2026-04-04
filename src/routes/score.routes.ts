import { Router } from "express";
import { calculateScore } from "../controllers/score.controller";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.post("/calculate", authMiddleware, calculateScore);

export default router;
