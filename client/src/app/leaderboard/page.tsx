"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api, type LeaderboardUser } from "@/lib/api";

export default function Leaderboard() {
  const [users, setUsers] = useState<LeaderboardUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.users
      .leaderboard()
      .then(setUsers)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-bold">Leaderboard</h1>
      <p className="mt-2 text-gray-400">Top developers ranked by GitScore</p>

      {loading ? (
        <div className="mt-12 flex justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-600 border-t-emerald-400" />
        </div>
      ) : users.length === 0 ? (
        <div className="mt-12 text-center">
          <p className="text-gray-500">
            No scored developers yet. Be the first!
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {users.map((user, i) => (
            <Link
              key={user._id}
              href={`/users/${user.username}`}
              className="flex items-center gap-4 rounded-xl border border-gray-800 bg-gray-900/50 p-4 hover:border-gray-700 transition-colors"
            >
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                  i === 0
                    ? "bg-yellow-500/20 text-yellow-400"
                    : i === 1
                    ? "bg-gray-400/20 text-gray-300"
                    : i === 2
                    ? "bg-amber-600/20 text-amber-500"
                    : "bg-gray-800 text-gray-400"
                }`}
              >
                {i + 1}
              </div>
              <img
                src={user.avatarUrl}
                alt={user.username}
                className="h-10 w-10 rounded-full"
              />
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate">
                  {user.displayName || user.username}
                </div>
                <div className="text-sm text-gray-500">@{user.username}</div>
              </div>
              <div className="flex items-center gap-2">
                {user.languages.slice(0, 3).map((lang) => (
                  <span
                    key={lang}
                    className="hidden sm:inline rounded-full bg-gray-800 px-2 py-0.5 text-xs text-gray-400"
                  >
                    {lang}
                  </span>
                ))}
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-emerald-400">
                  {user.gitScore}
                </div>
                <div className="text-xs text-gray-500">GitScore</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
