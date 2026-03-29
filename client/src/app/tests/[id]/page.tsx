"use client";

import { useState, useEffect, useCallback } from "react";

const mockTest = {
  id: "1",
  title: "Two Sum",
  description:
    "Given an array of integers `nums` and an integer `target`, return indices of the two numbers that add up to `target`. You may assume each input has exactly one solution.",
  category: "algorithms",
  difficulty: "easy",
  timeLimit: 15,
  starterCode:
    "function twoSum(nums: number[], target: number): number[] {\n  // Your code here\n}",
  testCases: [
    { input: "[2,7,11,15], 9", expectedOutput: "[0,1]", hidden: false },
    { input: "[3,2,4], 6", expectedOutput: "[1,2]", hidden: false },
    { input: "hidden", expectedOutput: "hidden", hidden: true },
  ],
};

export default function TestDetailPage() {
  const test = mockTest;

  const [code, setCode] = useState(test.starterCode);
  const [timeLeft, setTimeLeft] = useState(test.timeLimit * 60);
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<{
    score: number;
    passed: number;
    total: number;
  } | null>(null);

  useEffect(() => {
    if (!started || submitted || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [started, submitted, timeLeft]);

  const handleSubmit = useCallback(() => {
    // Mock scoring
    const total = test.testCases.length;
    const passed = Math.floor(Math.random() * (total + 1));
    const score = Math.round((passed / total) * 100);
    setResult({ score, passed, total });
    setSubmitted(true);
  }, [test.testCases.length]);

  useEffect(() => {
    if (started && timeLeft === 0 && !submitted) {
      handleSubmit();
    }
  }, [timeLeft, started, submitted, handleSubmit]);

  const formatTime = (s: number) => {
    const min = Math.floor(s / 60);
    const sec = s % 60;
    return `${min}:${sec.toString().padStart(2, "0")}`;
  };

  const difficultyColor: Record<string, string> = {
    easy: "bg-green-500/10 text-green-400",
    medium: "bg-yellow-500/10 text-yellow-400",
    hard: "bg-red-500/10 text-red-400",
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">{test.title}</h1>
          <div className="flex items-center gap-3 mt-2">
            <span
              className={`px-2.5 py-0.5 text-xs rounded-full font-medium ${difficultyColor[test.difficulty]}`}
            >
              {test.difficulty}
            </span>
            <span className="text-sm text-foreground/50">
              {test.category.replace("-", " ")}
            </span>
            <span className="text-sm text-foreground/50">
              {test.timeLimit} min
            </span>
          </div>
        </div>
        {started && (
          <div
            className={`text-2xl font-mono font-bold ${
              timeLeft < 60 ? "text-red-400" : "text-primary"
            }`}
          >
            {formatTime(timeLeft)}
          </div>
        )}
      </div>

      {/* Description */}
      <div className="rounded-xl bg-surface border border-surface-light p-6 mb-6">
        <h2 className="font-semibold mb-2">Description</h2>
        <p className="text-foreground/70 text-sm whitespace-pre-wrap">
          {test.description}
        </p>

        <h3 className="font-semibold mt-4 mb-2 text-sm">Test Cases</h3>
        <div className="space-y-2">
          {test.testCases.map((tc, i) =>
            tc.hidden ? (
              <div
                key={i}
                className="text-xs text-foreground/40 italic"
              >
                Hidden test case
              </div>
            ) : (
              <div
                key={i}
                className="flex gap-4 text-sm font-mono bg-surface-light rounded-lg px-4 py-2"
              >
                <span className="text-foreground/50">
                  Input: <span className="text-foreground/80">{tc.input}</span>
                </span>
                <span className="text-foreground/50">
                  Output:{" "}
                  <span className="text-foreground/80">{tc.expectedOutput}</span>
                </span>
              </div>
            )
          )}
        </div>
      </div>

      {/* Code Editor */}
      <div className="rounded-xl bg-surface border border-surface-light overflow-hidden mb-6">
        <div className="flex items-center justify-between px-4 py-2 bg-surface-light border-b border-surface-light">
          <span className="text-sm font-medium text-foreground/70">Solution</span>
          <span className="text-xs text-foreground/40 font-mono">TypeScript</span>
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          disabled={!started || submitted}
          className="w-full bg-background text-foreground font-mono text-sm p-4 min-h-[300px] resize-y focus:outline-none disabled:opacity-50"
          spellCheck={false}
        />
      </div>

      {/* Actions */}
      {!started && !submitted && (
        <button
          onClick={() => setStarted(true)}
          className="rounded-xl bg-primary px-8 py-3 text-lg font-semibold text-background hover:bg-primary-dark transition shadow-lg shadow-primary/25"
        >
          Start Test
        </button>
      )}

      {started && !submitted && (
        <button
          onClick={handleSubmit}
          className="rounded-xl bg-green-600 px-8 py-3 text-lg font-semibold text-white hover:bg-green-700 transition"
        >
          Submit Solution
        </button>
      )}

      {/* Results */}
      {result && (
        <div className="mt-6 rounded-xl bg-surface border border-surface-light p-6">
          <h2 className="text-xl font-bold mb-4">Results</h2>
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <div
                className={`text-4xl font-bold ${
                  result.score >= 70 ? "text-success" : result.score >= 40 ? "text-warning" : "text-red-400"
                }`}
              >
                {result.score}
              </div>
              <div className="text-sm text-foreground/50 mt-1">Score</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary">
                {result.passed}/{result.total}
              </div>
              <div className="text-sm text-foreground/50 mt-1">Tests Passed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-foreground/70">
                {formatTime(test.timeLimit * 60 - timeLeft)}
              </div>
              <div className="text-sm text-foreground/50 mt-1">Time Taken</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
