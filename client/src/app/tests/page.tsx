"use client";

import { useState } from "react";
import Link from "next/link";

const mockTests = [
  { id: "1", title: "Two Sum", category: "algorithms", difficulty: "easy", timeLimit: 15 },
  { id: "2", title: "Valid Parentheses", category: "algorithms", difficulty: "easy", timeLimit: 15 },
  { id: "3", title: "Reverse Linked List", category: "algorithms", difficulty: "medium", timeLimit: 20 },
  { id: "4", title: "LRU Cache", category: "system-design", difficulty: "hard", timeLimit: 40 },
  { id: "5", title: "Promise.all Implementation", category: "javascript", difficulty: "medium", timeLimit: 25 },
  { id: "6", title: "Debounce Function", category: "javascript", difficulty: "easy", timeLimit: 15 },
  { id: "7", title: "Type-Safe Event Emitter", category: "typescript", difficulty: "medium", timeLimit: 30 },
  { id: "8", title: "Binary Tree Maximum Path Sum", category: "algorithms", difficulty: "hard", timeLimit: 35 },
  { id: "9", title: "REST API Design", category: "system-design", difficulty: "medium", timeLimit: 30 },
  { id: "10", title: "Rate Limiter", category: "system-design", difficulty: "hard", timeLimit: 35 },
];

const categories = ["all", "algorithms", "system-design", "javascript", "typescript"];
const difficulties = ["all", "easy", "medium", "hard"];

const difficultyColor: Record<string, string> = {
  easy: "bg-green-500/10 text-green-400",
  medium: "bg-yellow-500/10 text-yellow-400",
  hard: "bg-red-500/10 text-red-400",
};

export default function TestsPage() {
  const [category, setCategory] = useState("all");
  const [difficulty, setDifficulty] = useState("all");

  const filtered = mockTests.filter((t) => {
    if (category !== "all" && t.category !== category) return false;
    if (difficulty !== "all" && t.difficulty !== difficulty) return false;
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold">Coding Tests</h1>
        <p className="text-foreground/60 mt-2">
          Prove your skills with timed coding challenges
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="flex gap-2 flex-wrap">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition ${
                category === c
                  ? "bg-primary text-background"
                  : "bg-surface border border-surface-light text-foreground/70 hover:border-primary/50"
              }`}
            >
              {c === "all" ? "All" : c.replace("-", " ")}
            </button>
          ))}
        </div>
        <div className="flex gap-2 sm:ml-auto">
          {difficulties.map((d) => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition ${
                difficulty === d
                  ? "bg-primary text-background"
                  : "bg-surface border border-surface-light text-foreground/70 hover:border-primary/50"
              }`}
            >
              {d === "all" ? "All" : d}
            </button>
          ))}
        </div>
      </div>

      {/* Test Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filtered.map((test) => (
          <Link
            key={test.id}
            href={`/tests/${test.id}`}
            className="rounded-xl bg-surface border border-surface-light p-6 hover:border-primary/50 transition group"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-semibold text-lg group-hover:text-primary transition">
                {test.title}
              </h3>
              <span
                className={`px-2.5 py-0.5 text-xs rounded-full font-medium ${difficultyColor[test.difficulty]}`}
              >
                {test.difficulty}
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm text-foreground/50">
              <span className="px-2 py-0.5 rounded bg-surface-light text-foreground/60">
                {test.category.replace("-", " ")}
              </span>
              <span>{test.timeLimit} min</span>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-foreground/50">
          No tests match your filters. Try adjusting them.
        </div>
      )}
    </div>
  );
}
