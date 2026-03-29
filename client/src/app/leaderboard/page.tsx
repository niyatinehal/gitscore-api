import Link from "next/link";

const mockLeaderboard = [
  { rank: 1, username: "torvalds", displayName: "Linus Torvalds", score: 98, languages: ["C", "Shell"], commits: 18420, avatar: "" },
  { rank: 2, username: "gaearon", displayName: "Dan Abramov", score: 95, languages: ["JavaScript", "TypeScript"], commits: 12300, avatar: "" },
  { rank: 3, username: "sindresorhus", displayName: "Sindre Sorhus", score: 93, languages: ["TypeScript", "JavaScript", "Swift"], commits: 15600, avatar: "" },
  { rank: 4, username: "tj", displayName: "TJ Holowaychuk", score: 91, languages: ["Go", "JavaScript"], commits: 9800, avatar: "" },
  { rank: 5, username: "yyx990803", displayName: "Evan You", score: 90, languages: ["TypeScript", "JavaScript"], commits: 11200, avatar: "" },
  { rank: 6, username: "ThePrimeagen", displayName: "ThePrimeagen", score: 88, languages: ["TypeScript", "Rust", "Go"], commits: 7600, avatar: "" },
  { rank: 7, username: "antirez", displayName: "Salvatore Sanfilippo", score: 87, languages: ["C", "Ruby", "Tcl"], commits: 6500, avatar: "" },
  { rank: 8, username: "rauchg", displayName: "Guillermo Rauch", score: 85, languages: ["JavaScript", "TypeScript"], commits: 5400, avatar: "" },
  { rank: 9, username: "mitchellh", displayName: "Mitchell Hashimoto", score: 84, languages: ["Go", "Zig", "C"], commits: 8900, avatar: "" },
  { rank: 10, username: "kelseyhightower", displayName: "Kelsey Hightower", score: 82, languages: ["Go", "Python", "Shell"], commits: 4300, avatar: "" },
];

function medalColor(rank: number) {
  if (rank === 1) return "text-yellow-400";
  if (rank === 2) return "text-gray-300";
  if (rank === 3) return "text-amber-600";
  return "text-foreground/50";
}

export default function LeaderboardPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold">Leaderboard</h1>
        <p className="text-foreground/60 mt-2">
          Top developers ranked by GitScore
        </p>
      </div>

      <div className="rounded-2xl border border-surface-light overflow-hidden">
        <table className="w-full">
          <thead className="bg-surface">
            <tr className="text-left text-sm text-foreground/50">
              <th className="px-6 py-4 w-16">Rank</th>
              <th className="px-6 py-4">Developer</th>
              <th className="px-6 py-4 hidden sm:table-cell">Languages</th>
              <th className="px-6 py-4 text-right">Commits</th>
              <th className="px-6 py-4 text-right">Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-light">
            {mockLeaderboard.map((dev) => (
              <tr
                key={dev.username}
                className="hover:bg-surface/50 transition"
              >
                <td className={`px-6 py-4 font-bold text-lg ${medalColor(dev.rank)}`}>
                  {dev.rank <= 3 ? ["🥇", "🥈", "🥉"][dev.rank - 1] : `#${dev.rank}`}
                </td>
                <td className="px-6 py-4">
                  <Link
                    href={`/profile/${dev.username}`}
                    className="hover:text-primary transition"
                  >
                    <div className="font-semibold">{dev.displayName}</div>
                    <div className="text-sm text-foreground/50">@{dev.username}</div>
                  </Link>
                </td>
                <td className="px-6 py-4 hidden sm:table-cell">
                  <div className="flex gap-1 flex-wrap">
                    {dev.languages.map((lang) => (
                      <span
                        key={lang}
                        className="px-2 py-0.5 text-xs rounded-full bg-surface-light text-foreground/70"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4 text-right text-sm text-foreground/60">
                  {dev.commits.toLocaleString()}
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary font-bold">
                    {dev.score}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
