"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api, type CodingTest } from "@/lib/api";

const CATEGORIES = ["All", "algorithms", "javascript", "typescript", "system-design"];
const DIFFICULTIES = ["All", "easy", "medium", "hard"];

const difficultyColors: Record<string, string> = {
  easy: "text-green-400 bg-green-900/20",
  medium: "text-yellow-400 bg-yellow-900/20",
  hard: "text-red-400 bg-red-900/20",
};

export default function Tests() {
  const [tests, setTests] = useState<CodingTest[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");

  useEffect(() => {
    setLoading(true);
    const params: Record<string, string> = {};
    if (category !== "All") params.category = category;
    if (difficulty !== "All") params.difficulty = difficulty;

    api.tests
      .list(params)
      .then(setTests)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [category, difficulty]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Coding Tests</h1>
          <p className="mt-2 text-gray-400">
            Practice your skills and prove your expertise
          </p>
        </div>
        <Link
          href="/tests/results"
          className="rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 transition-colors"
        >
          My Results
        </Link>
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-wrap gap-4">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-gray-300 focus:border-emerald-500 focus:outline-none"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c === "All" ? "All Categories" : c}
            </option>
          ))}
        </select>
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="rounded-lg border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-gray-300 focus:border-emerald-500 focus:outline-none"
        >
          {DIFFICULTIES.map((d) => (
            <option key={d} value={d}>
              {d === "All"
                ? "All Difficulties"
                : d.charAt(0).toUpperCase() + d.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="mt-12 flex justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-600 border-t-emerald-400" />
        </div>
      ) : tests.length === 0 ? (
        <div className="mt-12 text-center text-gray-500">
          No tests found matching your filters.
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {tests.map((test) => (
            <Link
              key={test._id}
              href={`/tests/${test._id}`}
              className="flex items-center justify-between rounded-xl border border-gray-800 bg-gray-900/50 p-4 hover:border-gray-700 transition-colors"
            >
              <div>
                <h3 className="font-medium">{test.title}</h3>
                <div className="mt-1 flex items-center gap-3 text-sm text-gray-500">
                  <span>{test.category}</span>
                  <span>&middot;</span>
                  <span>{test.timeLimit} min</span>
                </div>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  difficultyColors[test.difficulty] || ""
                }`}
              >
                {test.difficulty}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
