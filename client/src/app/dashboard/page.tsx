"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { api } from "@/lib/api";
import Link from "next/link";

export default function Dashboard() {
  const { user, loading, refreshUser } = useAuth();
  const router = useRouter();
  const [calculating, setCalculating] = useState(false);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-600 border-t-emerald-400" />
      </div>
    );
  }

  if (!user) {
    router.push("/");
    return null;
  }

  const handleCalculate = async () => {
    setCalculating(true);
    try {
      await api.score.calculate();
      await refreshUser();
    } catch (err) {
      console.error("Score calculation failed:", err);
    } finally {
      setCalculating(false);
    }
  };

  const metrics = user.metrics;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* Profile header */}
      <div className="flex items-center gap-6">
        <img
          src={user.avatarUrl}
          alt={user.username}
          className="h-20 w-20 rounded-full ring-2 ring-emerald-500/50"
        />
        <div>
          <h1 className="text-2xl font-bold">{user.displayName || user.username}</h1>
          <p className="text-gray-400">@{user.username}</p>
          {user.bio && <p className="mt-1 text-sm text-gray-500">{user.bio}</p>}
        </div>
      </div>

      {/* Score card */}
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        <div className="sm:col-span-1 rounded-xl border border-gray-800 bg-gray-900/50 p-6 text-center">
          <div className="text-sm font-medium text-gray-400">Your GitScore</div>
          <div className="mt-2 text-6xl font-bold text-emerald-400">
            {user.gitScore}
          </div>
          <div className="mt-1 text-xs text-gray-500">out of 100</div>
          <button
            onClick={handleCalculate}
            disabled={calculating}
            className="mt-4 w-full rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {calculating ? "Calculating..." : "Recalculate Score"}
          </button>
        </div>

        {/* Metrics */}
        <div className="sm:col-span-2 rounded-xl border border-gray-800 bg-gray-900/50 p-6">
          <h2 className="text-lg font-semibold">Metrics Breakdown</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
            <MetricItem label="Commits" value={metrics.totalCommits} />
            <MetricItem label="Pull Requests" value={metrics.totalPRs} />
            <MetricItem label="Code Reviews" value={metrics.codeReviews} />
            <MetricItem label="OSS Contributions" value={metrics.ossContributions} />
            <MetricItem label="Repositories" value={metrics.repoCount} />
          </div>
        </div>
      </div>

      {/* Languages & Top Repos */}
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-6">
          <h2 className="text-lg font-semibold">Languages</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {user.languages.length > 0 ? (
              user.languages.map((lang) => (
                <span
                  key={lang}
                  className="rounded-full bg-gray-800 px-3 py-1 text-sm text-gray-300"
                >
                  {lang}
                </span>
              ))
            ) : (
              <p className="text-sm text-gray-500">
                Calculate your score to see languages.
              </p>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-6">
          <h2 className="text-lg font-semibold">Top Repositories</h2>
          <div className="mt-3 space-y-3">
            {user.topRepos.length > 0 ? (
              user.topRepos.map((repo) => (
                <div
                  key={repo.name}
                  className="flex items-center justify-between"
                >
                  <div>
                    <div className="text-sm font-medium">{repo.name}</div>
                    <div className="text-xs text-gray-500">{repo.language}</div>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-yellow-400">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z" />
                    </svg>
                    {repo.stars}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500">
                Calculate your score to see top repos.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Quick links */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Link
          href="/tests"
          className="rounded-xl border border-gray-800 bg-gray-900/50 p-4 text-center hover:border-emerald-600 transition-colors"
        >
          <div className="text-sm font-medium text-emerald-400">Take a Test</div>
          <div className="text-xs text-gray-500 mt-1">Practice coding challenges</div>
        </Link>
        <Link
          href="/companies"
          className="rounded-xl border border-gray-800 bg-gray-900/50 p-4 text-center hover:border-emerald-600 transition-colors"
        >
          <div className="text-sm font-medium text-emerald-400">Browse Companies</div>
          <div className="text-xs text-gray-500 mt-1">Find your next opportunity</div>
        </Link>
        <Link
          href="/applications"
          className="rounded-xl border border-gray-800 bg-gray-900/50 p-4 text-center hover:border-emerald-600 transition-colors"
        >
          <div className="text-sm font-medium text-emerald-400">My Applications</div>
          <div className="text-xs text-gray-500 mt-1">Track your applications</div>
        </Link>
      </div>
    </div>
  );
}

function MetricItem({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg bg-gray-800/50 p-3">
      <div className="text-2xl font-bold">{value.toLocaleString()}</div>
      <div className="text-xs text-gray-400">{label}</div>
    </div>
  );
}
