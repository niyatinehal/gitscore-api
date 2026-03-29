import Link from "next/link";

const stats = [
  { label: "Developers Scored", value: "12,400+" },
  { label: "Coding Tests Completed", value: "48,000+" },
  { label: "GitHub Repos Analyzed", value: "2.1M+" },
];

const features = [
  {
    title: "AI-Powered GitHub Scoring",
    description:
      "Connect your GitHub and let our AI analyze your commits, PRs, code reviews, and OSS contributions to generate your GitScore.",
    icon: "📊",
  },
  {
    title: "Real-Time Coding Tests",
    description:
      "Prove your skills with timed coding challenges across algorithms, system design, and language-specific problems.",
    icon: "💻",
  },
  {
    title: "Apply to Top Companies",
    description:
      "Browse companies hiring now and apply directly with your GitScore and test results — no resume needed.",
    icon: "🚀",
  },
  {
    title: "Compete & Climb",
    description:
      "See how you rank against other developers on the leaderboard. Higher scores mean more visibility to employers.",
    icon: "🏆",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
              Your Code Speaks.
              <br />
              <span className="text-primary">We Quantify It.</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-foreground/70 leading-relaxed">
              Connect your GitHub, take coding challenges, and build an objective
              developer profile. Then apply to top companies with your GitScore —
              no resumes, no guesswork.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`https://github.com/login/oauth/authorize?client_id=${process.env.NEXT_PUBLIC_GITHUB_CLIENT_ID || "demo"}&scope=read:user`}
                className="rounded-xl bg-primary px-8 py-3 text-lg font-semibold text-background hover:bg-primary-dark transition shadow-lg shadow-primary/25"
              >
                Get Your GitScore
              </a>
              <Link
                href="/tests"
                className="rounded-xl border border-surface-light px-8 py-3 text-lg font-semibold text-foreground hover:bg-surface transition"
              >
                Take a Coding Test
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="mt-1 text-sm text-foreground/50">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-surface/50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">How It Works</h2>
          <p className="text-center text-foreground/60 mb-12 max-w-xl mx-auto">
            Three steps from code to career opportunities
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Connect GitHub",
                desc: "Sign in with your GitHub account. Our AI analyzes your repos, commits, and contributions.",
              },
              {
                step: "2",
                title: "Prove Your Skills",
                desc: "Take real-time coding tests to supplement your GitScore with verified problem-solving ability.",
              },
              {
                step: "3",
                title: "Apply to Companies",
                desc: "Browse top companies and apply with your GitScore and test results as your technical resume.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl bg-surface border border-surface-light p-8 text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/20 text-primary font-bold text-xl mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-foreground/60 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            Everything You Need to Stand Out
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl bg-surface border border-surface-light p-6 hover:border-primary/50 transition"
              >
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-foreground/60">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold mb-4">Ready to let your code do the talking?</h2>
          <p className="text-foreground/60 mb-8">
            Join thousands of developers who prove their skills with real code, not resumes.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`https://github.com/login/oauth/authorize?client_id=${process.env.NEXT_PUBLIC_GITHUB_CLIENT_ID || "demo"}&scope=read:user`}
              className="rounded-xl bg-primary px-8 py-3 text-lg font-semibold text-background hover:bg-primary-dark transition shadow-lg shadow-primary/25"
            >
              Get Started — It&apos;s Free
            </a>
            <Link
              href="/companies"
              className="rounded-xl border border-surface-light px-8 py-3 text-lg font-semibold text-foreground hover:bg-surface transition"
            >
              Browse Companies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
