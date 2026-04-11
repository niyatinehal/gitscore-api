"use client";

import { useEffect, useState, useRef } from "react";
import { use } from "react";
import { api, type CodingTest, type TestSubmitResult } from "@/lib/api";
import { useAuth } from "@/lib/auth";

export default function TestDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { user } = useAuth();
  const [test, setTest] = useState<CodingTest | null>(null);
  const [loading, setLoading] = useState(true);
  const [code, setCode] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<TestSubmitResult | null>(null);
  const startTime = useRef(Date.now());

  useEffect(() => {
    api.tests
      .get(id)
      .then((t) => {
        setTest(t);
        setCode(t.starterCode || "");
        startTime.current = Date.now();
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async () => {
    if (!test) return;
    setSubmitting(true);
    try {
      const timeSpent = Math.floor((Date.now() - startTime.current) / 1000);
      const res = await api.tests.submit(test._id, code, timeSpent);
      setResult(res);
    } catch (err) {
      console.error("Submit failed:", err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-600 border-t-emerald-400" />
      </div>
    );
  }

  if (!test) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 text-center text-gray-500">
        Test not found.
      </div>
    );
  }

  const difficultyColors: Record<string, string> = {
    easy: "text-green-400 bg-green-900/20",
    medium: "text-yellow-400 bg-yellow-900/20",
    hard: "text-red-400 bg-red-900/20",
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{test.title}</h1>
          <div className="mt-1 flex items-center gap-3 text-sm text-gray-400">
            <span>{test.category}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                difficultyColors[test.difficulty] || ""
              }`}
            >
              {test.difficulty}
            </span>
            <span>{test.timeLimit} min time limit</span>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mt-6 rounded-xl border border-gray-800 bg-gray-900/50 p-5">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">
          Problem
        </h2>
        <p className="mt-2 text-gray-300 whitespace-pre-wrap">
          {test.description}
        </p>
      </div>

      {/* Test cases */}
      <div className="mt-4 rounded-xl border border-gray-800 bg-gray-900/50 p-5">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">
          Test Cases
        </h2>
        <div className="mt-3 space-y-2">
          {test.testCases.map((tc, i) => (
            <div key={i} className="rounded-lg bg-gray-800/50 p-3 text-sm">
              {tc.hidden ? (
                <span className="text-gray-500 italic">Hidden test case</span>
              ) : (
                <>
                  <div>
                    <span className="text-gray-500">Input: </span>
                    <code className="text-gray-300">{tc.input}</code>
                  </div>
                  <div>
                    <span className="text-gray-500">Expected: </span>
                    <code className="text-emerald-400">
                      {tc.expectedOutput}
                    </code>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Code editor */}
      <div className="mt-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">
            Your Solution
          </h2>
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          className="w-full rounded-xl border border-gray-800 bg-gray-950 p-4 font-mono text-sm text-gray-300 placeholder-gray-600 focus:border-emerald-500 focus:outline-none"
          rows={16}
        />
      </div>

      {/* Submit */}
      {result ? (
        <div className="mt-4 rounded-xl border border-gray-800 bg-gray-900/50 p-6 text-center">
          <div
            className={`text-4xl font-bold ${
              result.score >= 70 ? "text-emerald-400" : "text-yellow-400"
            }`}
          >
            {result.score}%
          </div>
          <div className="mt-1 text-sm text-gray-400">
            {result.passed}/{result.total} test cases passed
          </div>
          <button
            onClick={() => {
              setResult(null);
              startTime.current = Date.now();
            }}
            className="mt-4 rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-300 hover:bg-gray-800"
          >
            Try Again
          </button>
        </div>
      ) : user ? (
        <button
          onClick={handleSubmit}
          disabled={submitting || !code.trim()}
          className="mt-4 w-full rounded-lg bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {submitting ? "Submitting..." : "Submit Solution"}
        </button>
      ) : (
        <div className="mt-4 rounded-lg border border-gray-700 p-4 text-center text-sm text-gray-500">
          Sign in with GitHub to submit your solution.
        </div>
      )}
    </div>
  );
}
