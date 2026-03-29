import Link from "next/link";

export function Navbar() {
  return (
    <nav className="border-b border-surface-light bg-surface/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-primary">Git</span>
            <span className="text-2xl font-bold text-foreground">Score</span>
          </Link>

          <div className="hidden sm:flex items-center gap-8">
            <Link
              href="/leaderboard"
              className="text-sm text-foreground/70 hover:text-primary transition"
            >
              Leaderboard
            </Link>
            <Link
              href="/tests"
              className="text-sm text-foreground/70 hover:text-primary transition"
            >
              Coding Tests
            </Link>
            <Link
              href="/companies"
              className="text-sm text-foreground/70 hover:text-primary transition"
            >
              Companies
            </Link>
            <Link
              href="/applications"
              className="text-sm text-foreground/70 hover:text-primary transition"
            >
              Applications
            </Link>
            <Link
              href="/dashboard"
              className="text-sm text-foreground/70 hover:text-primary transition"
            >
              Dashboard
            </Link>
          </div>

          <a
            href={`https://github.com/login/oauth/authorize?client_id=${process.env.NEXT_PUBLIC_GITHUB_CLIENT_ID || "demo"}&scope=read:user`}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-background hover:bg-primary-dark transition"
          >
            Sign in with GitHub
          </a>
        </div>
      </div>
    </nav>
  );
}
