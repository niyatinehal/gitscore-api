"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { api, type TestResult } from "@/lib/api";

export default function TestResults() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [results, setResults] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.push("/");
      return;
    }

    api.tests
      .myResults()
      .then(setResults)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user, authLoading, router]);

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-600 border-t-emerald-400" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Test Results</h1>
          <p className="mt-2 text-gray-400">Your coding test submissions</p>
        </div>
        <Link
          href="/tests"
          className="rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 transition-colors"
        >
          Browse Tests
        </Link>
      </div>

      {results.length === 0 ? (
        <div className="mt-12 text-center">
          <p className="text-gray-500">
            You haven&apos;t submitted any test solutions yet.
          </p>
          <Link
            href="/tests"
            className="mt-4 inline-block text-sm text-emerald-400 hover:underline"
          >
            Take your first test
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {results.map((r) => (
            <div
              key={r._id}
              className="flex items-center justify-between rounded-xl border border-gray-800 bg-gray-900/50 p-4"
            >
              <div>
                <h3 className="font-medium">{r.testId.title}</h3>
                <div className="mt-1 flex items-center gap-3 text-sm text-gray-500">
                  <span>{r.testId.category}</span>
                  <span>&middot;</span>
                  <span>{r.testId.difficulty}</span>
                  <span>&middot;</span>
                  <span>{Math.floor(r.timeSpent / 60)}m {r.timeSpent % 60}s</span>
                </div>
              </div>
              <div className="text-right">
                <div
                  className={`text-2xl font-bold ${
                    r.score >= 70
                      ? "text-emerald-400"
                      : r.score >= 40
                      ? "text-yellow-400"
                      : "text-red-400"
                  }`}
                >
                  {r.score}%
                </div>
                <div className="text-xs text-gray-500">
                  {r.passed}/{r.total} passed
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
