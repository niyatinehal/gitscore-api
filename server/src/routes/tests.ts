import { Router, Request, Response } from "express";
import { CodingTest } from "../models/CodingTest";
import { TestResult } from "../models/TestResult";
import { authMiddleware, AuthRequest } from "../middleware/auth";

const router = Router();

// List all coding tests
router.get("/", async (req: Request, res: Response) => {
  const { category, difficulty } = req.query;
  const filter: Record<string, unknown> = {};
  if (category) filter.category = category;
  if (difficulty) filter.difficulty = difficulty;

  const tests = await CodingTest.find(filter)
    .select("title description category difficulty timeLimit")
    .sort({ difficulty: 1 });
  res.json(tests);
});

// Get single test (hide hidden test case outputs)
router.get("/:id", async (req: Request, res: Response) => {
  const test = await CodingTest.findById(req.params.id);
  if (!test) return res.status(404).json({ error: "Test not found" });

  const sanitized = test.toObject();
  sanitized.testCases = sanitized.testCases.map((tc) =>
    tc.hidden ? { input: tc.input, expectedOutput: "hidden", hidden: true } : tc
  );
  res.json(sanitized);
});

// Submit test solution (mock scoring)
router.post("/:id/submit", authMiddleware, async (req: AuthRequest, res: Response) => {
  const test = await CodingTest.findById(req.params.id);
  if (!test) return res.status(404).json({ error: "Test not found" });

  const { code, timeSpent } = req.body;
  if (!code) return res.status(400).json({ error: "Code is required" });

  // Mock scoring: randomly pass each test case
  const results = test.testCases.map(() => Math.random() > 0.3);
  const passed = results.filter(Boolean).length;
  const total = test.testCases.length;
  const score = Math.round((passed / total) * 100);

  const result = await TestResult.create({
    userId: req.userId,
    testId: test._id,
    code,
    score,
    passed,
    total,
    timeSpent: timeSpent || 0,
  });

  res.json({ score, passed, total, resultId: result._id });
});

// Get current user's test results
router.get("/results/me", authMiddleware, async (req: AuthRequest, res: Response) => {
  const results = await TestResult.find({ userId: req.userId })
    .populate("testId", "title category difficulty")
    .sort({ completedAt: -1 });
  res.json(results);
});

export default router;
