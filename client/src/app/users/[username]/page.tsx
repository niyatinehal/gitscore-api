"use client";

import { useEffect, useState } from "react";
import { use } from "react";
import { api, type User } from "@/lib/api";

export default function UserProfile({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = use(params);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    api.users
      .profile(username)
      .then(setUser)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [username]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-600 border-t-emerald-400" />
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 text-center text-gray-500">
        User not found.
      </div>
    );
  }

  const metrics = user.metrics;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      {/* Profile header */}
      <div className="flex items-center gap-6">
        <img
          src={user.avatarUrl}
          alt={user.username}
          className="h-24 w-24 rounded-full ring-2 ring-emerald-500/50"
        />
        <div>
          <h1 className="text-3xl font-bold">
            {user.displayName || user.username}
          </h1>
          <p className="text-gray-400">@{user.username}</p>
          {user.bio && <p className="mt-2 text-sm text-gray-500">{user.bio}</p>}
        </div>
      </div>

      {/* Score */}
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-6 text-center">
          <div className="text-sm font-medium text-gray-400">GitScore</div>
          <div className="mt-2 text-6xl font-bold text-emerald-400">
            {user.gitScore}
          </div>
          <div className="mt-1 text-xs text-gray-500">out of 100</div>
        </div>

        <div className="sm:col-span-2 rounded-xl border border-gray-800 bg-gray-900/50 p-6">
          <h2 className="text-lg font-semibold">Metrics</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
            <Metric label="Commits" value={metrics.totalCommits} />
            <Metric label="Pull Requests" value={metrics.totalPRs} />
            <Metric label="Code Reviews" value={metrics.codeReviews} />
            <Metric label="OSS Contributions" value={metrics.ossContributions} />
            <Metric label="Repositories" value={metrics.repoCount} />
          </div>
        </div>
      </div>

      {/* Languages */}
      {user.languages.length > 0 && (
        <div className="mt-6 rounded-xl border border-gray-800 bg-gray-900/50 p-6">
          <h2 className="text-lg font-semibold">Languages</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {user.languages.map((lang) => (
              <span
                key={lang}
                className="rounded-full bg-gray-800 px-3 py-1 text-sm text-gray-300"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Top Repos */}
      {user.topRepos.length > 0 && (
        <div className="mt-6 rounded-xl border border-gray-800 bg-gray-900/50 p-6">
          <h2 className="text-lg font-semibold">Top Repositories</h2>
          <div className="mt-4 space-y-3">
            {user.topRepos.map((repo) => (
              <div
                key={repo.name}
                className="flex items-center justify-between rounded-lg bg-gray-800/50 p-3"
              >
                <div>
                  <div className="font-medium">{repo.name}</div>
                  <div className="text-sm text-gray-500">
                    {repo.language}
                    {repo.description && ` — ${repo.description}`}
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm text-yellow-400">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z" />
                  </svg>
                  {repo.stars}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg bg-gray-800/50 p-3">
      <div className="text-2xl font-bold">{value.toLocaleString()}</div>
      <div className="text-xs text-gray-400">{label}</div>
    </div>
  );
}
