import { Router } from "express";
import {
  getLeaderboard,
  getProfile,
  searchUsers,
  updateMe,
  deleteMe,
} from "../controllers/user.controller";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.get("/", searchUsers);
router.get("/leaderboard", getLeaderboard);
router.patch("/me", authMiddleware, updateMe);
router.delete("/me", authMiddleware, deleteMe);
router.get("/:username", getProfile);

export default router;
