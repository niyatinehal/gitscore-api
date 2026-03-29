import { ScoreRing } from "@/components/ScoreRing";

const mockProfile = {
  displayName: "Linus Torvalds",
  username: "torvalds",
  bio: "Creator of Linux and Git",
  gitScore: 98,
  languages: ["C", "Shell", "Makefile"],
  metrics: {
    totalCommits: 18420,
    totalPRs: 1200,
    codeReviews: 890,
    ossContributions: 250,
    repoCount: 12,
  },
  topRepos: [
    { name: "linux", stars: 175000, language: "C", description: "Linux kernel source tree" },
    { name: "subsurface-for-dirk", stars: 2400, language: "C++", description: "Dive log program" },
  ],
  testBadges: [
    { category: "algorithms", score: 95, count: 4 },
    { category: "system-design", score: 88, count: 2 },
    { category: "javascript", score: 92, count: 3 },
  ],
};

const metricLabels: Record<string, string> = {
  totalCommits: "Commits",
  totalPRs: "Pull Requests",
  codeReviews: "Code Reviews",
  ossContributions: "OSS Contributions",
  repoCount: "Repositories",
};

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const profile = mockProfile;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="rounded-2xl bg-surface border border-surface-light p-8">
        <div className="flex flex-col sm:flex-row items-start gap-8">
          <div className="flex-shrink-0">
            <div className="w-24 h-24 rounded-full bg-surface-light flex items-center justify-center text-3xl font-bold text-primary">
              {profile.displayName[0]}
            </div>
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold">{profile.displayName}</h1>
            <p className="text-foreground/50">@{username}</p>
            <p className="text-foreground/70 mt-2">{profile.bio}</p>
            <div className="flex gap-2 mt-4 flex-wrap">
              {profile.languages.map((lang) => (
                <span
                  key={lang}
                  className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
          <ScoreRing score={profile.gitScore} size={140} />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mt-10">
          {Object.entries(profile.metrics).map(([key, value]) => (
            <div key={key} className="text-center">
              <div className="text-2xl font-bold text-primary">
                {value.toLocaleString()}
              </div>
              <div className="text-xs text-foreground/50 mt-1">
                {metricLabels[key] || key}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Coding Test Badges */}
      <h2 className="text-xl font-bold mt-10 mb-4">Coding Test Badges</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        {profile.testBadges.map((badge) => (
          <div
            key={badge.category}
            className="rounded-xl bg-surface border border-surface-light p-5 text-center"
          >
            <div
              className={`text-3xl font-bold ${
                badge.score >= 80 ? "text-success" : badge.score >= 50 ? "text-warning" : "text-red-400"
              }`}
            >
              {badge.score}
            </div>
            <div className="text-sm font-medium mt-1 capitalize">
              {badge.category.replace("-", " ")}
            </div>
            <div className="text-xs text-foreground/50 mt-1">
              {badge.count} test{badge.count !== 1 ? "s" : ""} completed
            </div>
          </div>
        ))}
      </div>

      {/* Top Repos */}
      <h2 className="text-xl font-bold mb-4">Top Repositories</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {profile.topRepos.map((repo) => (
          <div
            key={repo.name}
            className="rounded-xl bg-surface border border-surface-light p-5 hover:border-primary/50 transition"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-primary">{repo.name}</h3>
              <span className="text-sm text-foreground/50">
                &#9733; {repo.stars.toLocaleString()}
              </span>
            </div>
            <p className="text-sm text-foreground/60 mb-3">{repo.description}</p>
            <span className="px-2 py-0.5 text-xs rounded-full bg-surface-light text-foreground/70">
              {repo.language}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
