import { Request, Response } from "express";
import { CodingTest } from "../models/CodingTest";
import { TestResult } from "../models/TestResult";
import { AuthRequest } from "../middleware/auth";

export async function listTests(req: Request, res: Response): Promise<void> {
  const { category, difficulty } = req.query as Record<string, string>;

  const filter: Record<string, unknown> = {};
  if (category) filter.category = category;
  if (difficulty) filter.difficulty = difficulty;

  const tests = await CodingTest.find(filter)
    .select("title description category difficulty timeLimit")
    .sort({ difficulty: 1 });

  res.json(tests);
}

export async function getTest(req: Request, res: Response): Promise<void> {
  const test = await CodingTest.findById(req.params.id);
  if (!test) {
    res.status(404).json({ error: "Test not found" });
    return;
  }

  const sanitized = test.toObject();
  sanitized.testCases = sanitized.testCases.map((tc) =>
    tc.hidden ? { input: tc.input, expectedOutput: "hidden", hidden: true } : tc
  );

  res.json(sanitized);
}

export async function submitSolution(req: AuthRequest, res: Response): Promise<void> {
  const test = await CodingTest.findById(req.params.id);
  if (!test) {
    res.status(404).json({ error: "Test not found" });
    return;
  }

  const { code, timeSpent } = req.body as { code?: string; timeSpent?: number };
  if (!code) {
    res.status(400).json({ error: "code is required" });
    return;
  }

  // TODO (Phase 2): replace with a real sandboxed code execution engine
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
    timeSpent: timeSpent ?? 0,
  });

  res.json({ score, passed, total, resultId: result._id });
}

export async function getMyResults(req: AuthRequest, res: Response): Promise<void> {
  const results = await TestResult.find({ userId: req.userId })
    .populate("testId", "title category difficulty")
    .sort({ completedAt: -1 });

  res.json(results);
}
