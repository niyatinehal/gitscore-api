import { Router } from "express";
import { listTests, getTest, submitSolution, getMyResults } from "../controllers/test.controller";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.get("/", listTests);
router.get("/results/me", authMiddleware, getMyResults);
router.get("/:id", getTest);
router.post("/:id/submit", authMiddleware, submitSolution);

export default router;
