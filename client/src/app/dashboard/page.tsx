"use client";

import Link from "next/link";
import { ScoreRing } from "@/components/ScoreRing";

const mockUser = {
  displayName: "Jane Developer",
  username: "janedev",
  avatarUrl: "",
  gitScore: 82,
  languages: ["TypeScript", "Python", "Go", "Rust"],
  metrics: {
    totalCommits: 1847,
    totalPRs: 312,
    codeReviews: 189,
    ossContributions: 47,
    repoCount: 34,
  },
  topRepos: [
    { name: "web-framework", stars: 234, language: "TypeScript", description: "A fast web framework" },
    { name: "ml-pipeline", stars: 89, language: "Python", description: "ML data pipeline toolkit" },
    { name: "cli-utils", stars: 56, language: "Go", description: "Developer CLI utilities" },
  ],
};

const mockTestResults = [
  { title: "Two Sum", category: "algorithms", score: 100, date: "2026-03-27" },
  { title: "Promise.all Implementation", category: "javascript", score: 85, date: "2026-03-25" },
  { title: "LRU Cache", category: "system-design", score: 67, date: "2026-03-22" },
  { title: "Debounce Function", category: "javascript", score: 100, date: "2026-03-20" },
];

const mockApplicationSummary = {
  total: 4,
  pending: 1,
  reviewed: 1,
  interview: 1,
  rejected: 1,
  accepted: 0,
};

const metricLabels: Record<string, string> = {
  totalCommits: "Total Commits",
  totalPRs: "Pull Requests",
  codeReviews: "Code Reviews",
  ossContributions: "OSS Contributions",
  repoCount: "Repositories",
};

export default function DashboardPage() {
  const user = mockUser;
  const avgTestScore = Math.round(
    mockTestResults.reduce((sum, r) => sum + r.score, 0) / mockTestResults.length
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-start gap-8 mb-12">
        <div className="flex-shrink-0">
          <div className="w-20 h-20 rounded-full bg-surface-light flex items-center justify-center text-2xl font-bold text-primary">
            {user.displayName[0]}
          </div>
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{user.displayName}</h1>
          <p className="text-foreground/50">@{user.username}</p>
          <div className="flex gap-2 mt-3 flex-wrap">
            {user.languages.map((lang) => (
              <span
                key={lang}
                className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>
        <ScoreRing score={user.gitScore} />
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-12">
        {Object.entries(user.metrics).map(([key, value]) => (
          <div
            key={key}
            className="rounded-xl bg-surface border border-surface-light p-4 text-center"
          >
            <div className="text-2xl font-bold text-primary">
              {value.toLocaleString()}
            </div>
            <div className="text-xs text-foreground/50 mt-1">
              {metricLabels[key] || key}
            </div>
          </div>
        ))}
      </div>

      {/* Top Repos */}
      <h2 className="text-xl font-bold mb-4">Top Repositories</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
        {user.topRepos.map((repo) => (
          <div
            key={repo.name}
            className="rounded-xl bg-surface border border-surface-light p-5 hover:border-primary/50 transition"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-primary">{repo.name}</h3>
              <span className="text-sm text-foreground/50">&#9733; {repo.stars}</span>
            </div>
            <p className="text-sm text-foreground/60 mb-3">{repo.description}</p>
            <span className="px-2 py-0.5 text-xs rounded-full bg-surface-light text-foreground/70">
              {repo.language}
            </span>
          </div>
        ))}
      </div>

      {/* Coding Test Results */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Coding Test Results</h2>
        <Link href="/tests" className="text-sm text-primary hover:underline">
          Take more tests
        </Link>
      </div>
      <div className="rounded-2xl bg-surface border border-surface-light p-6 mb-12">
        <div className="grid grid-cols-3 gap-4 mb-6 text-center">
          <div>
            <div className="text-2xl font-bold text-primary">{mockTestResults.length}</div>
            <div className="text-xs text-foreground/50 mt-1">Tests Completed</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">{avgTestScore}</div>
            <div className="text-xs text-foreground/50 mt-1">Average Score</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">
              {mockTestResults.filter((r) => r.score === 100).length}
            </div>
            <div className="text-xs text-foreground/50 mt-1">Perfect Scores</div>
          </div>
        </div>
        <div className="space-y-3">
          {mockTestResults.map((result) => (
            <div
              key={result.title}
              className="flex items-center justify-between py-2 border-t border-surface-light"
            >
              <div>
                <span className="font-medium text-sm">{result.title}</span>
                <span className="ml-2 px-2 py-0.5 text-xs rounded bg-surface-light text-foreground/60">
                  {result.category}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-foreground/40">{result.date}</span>
                <span
                  className={`font-bold text-sm ${
                    result.score >= 80 ? "text-success" : result.score >= 50 ? "text-warning" : "text-red-400"
                  }`}
                >
                  {result.score}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Applications Summary */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Applications</h2>
        <Link href="/applications" className="text-sm text-primary hover:underline">
          View all
        </Link>
      </div>
      <div className="rounded-2xl bg-surface border border-surface-light p-6">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-center">
          {[
            { label: "Total", value: mockApplicationSummary.total, color: "text-foreground" },
            { label: "Pending", value: mockApplicationSummary.pending, color: "text-yellow-400" },
            { label: "Reviewed", value: mockApplicationSummary.reviewed, color: "text-blue-400" },
            { label: "Interview", value: mockApplicationSummary.interview, color: "text-purple-400" },
            { label: "Accepted", value: mockApplicationSummary.accepted, color: "text-green-400" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-foreground/50 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
        {mockApplicationSummary.total === 0 && (
          <p className="text-center text-foreground/50 mt-4">
            No applications yet.{" "}
            <Link href="/companies" className="text-primary hover:underline">
              Browse companies
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
