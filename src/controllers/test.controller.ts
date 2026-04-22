import { Request, Response } from "express";
import { CodingTest, ITestCase } from "../models/CodingTest";
import { TestResult } from "../models/TestResult";
import { AuthRequest } from "../middleware/auth";
import { CompanyAuthRequest } from "../middleware/companyAuth";

const DIFFICULTIES = ["easy", "medium", "hard"] as const;
type Difficulty = (typeof DIFFICULTIES)[number];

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

export async function createTest(
  req: CompanyAuthRequest,
  res: Response
): Promise<void> {
  const {
    title,
    description,
    category,
    difficulty,
    timeLimit,
    starterCode,
    testCases,
  } = req.body as {
    title?: string;
    description?: string;
    category?: string;
    difficulty?: Difficulty;
    timeLimit?: number;
    starterCode?: string;
    testCases?: ITestCase[];
  };

  if (!title || !description || !category || !difficulty || timeLimit === undefined) {
    res.status(400).json({
      error: "title, description, category, difficulty, and timeLimit are required",
    });
    return;
  }

  if (!DIFFICULTIES.includes(difficulty)) {
    res.status(400).json({ error: "Invalid difficulty" });
    return;
  }

  const test = await CodingTest.create({
    title,
    description,
    category,
    difficulty,
    timeLimit,
    starterCode: starterCode ?? "",
    testCases: testCases ?? [],
  });

  res.status(201).json(test);
}

export async function updateTest(
  req: CompanyAuthRequest,
  res: Response
): Promise<void> {
  const updatable = [
    "title",
    "description",
    "category",
    "difficulty",
    "timeLimit",
    "starterCode",
    "testCases",
  ] as const;

  const updates: Record<string, unknown> = {};
  for (const field of updatable) {
    if (field in req.body) updates[field] = (req.body as Record<string, unknown>)[field];
  }

  if (
    updates.difficulty &&
    !DIFFICULTIES.includes(updates.difficulty as Difficulty)
  ) {
    res.status(400).json({ error: "Invalid difficulty" });
    return;
  }

  const test = await CodingTest.findByIdAndUpdate(req.params.id, updates, {
    new: true,
  });
  if (!test) {
    res.status(404).json({ error: "Test not found" });
    return;
  }
  res.json(test);
}

export async function deleteTest(
  req: CompanyAuthRequest,
  res: Response
): Promise<void> {
  const test = await CodingTest.findByIdAndDelete(req.params.id);
  if (!test) {
    res.status(404).json({ error: "Test not found" });
    return;
  }
  res.status(204).end();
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

export async function getResult(req: AuthRequest, res: Response): Promise<void> {
  const result = await TestResult.findById(req.params.id).populate(
    "testId",
    "title category difficulty"
  );
  if (!result || String(result.userId) !== req.userId) {
    res.status(404).json({ error: "Result not found" });
    return;
  }
  res.json(result);
}
