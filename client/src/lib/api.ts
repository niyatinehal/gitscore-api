const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...((options.headers as Record<string, string>) || {}),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed: ${res.status}`);
  }

  return res.json();
}

// Auth
export const api = {
  auth: {
    github: (code: string) =>
      request<{ token: string; user: User }>("/auth/github", {
        method: "POST",
        body: JSON.stringify({ code }),
      }),
    me: () => request<User>("/auth/me"),
  },

  users: {
    leaderboard: () => request<LeaderboardUser[]>("/users/leaderboard"),
    profile: (username: string) => request<User>(`/users/${username}`),
  },

  score: {
    calculate: () =>
      request<{ gitScore: number; metrics: ScoreMetrics; languages: string[] }>(
        "/score/calculate",
        { method: "POST" }
      ),
  },

  companies: {
    list: (params?: Record<string, string>) => {
      const qs = params ? "?" + new URLSearchParams(params).toString() : "";
      return request<CompaniesResponse>(`/companies${qs}`);
    },
    get: (id: string) => request<Company>(`/companies/${id}`),
  },

  tests: {
    list: (params?: Record<string, string>) => {
      const qs = params ? "?" + new URLSearchParams(params).toString() : "";
      return request<CodingTest[]>(`/tests${qs}`);
    },
    get: (id: string) => request<CodingTest>(`/tests/${id}`),
    submit: (id: string, code: string, timeSpent: number) =>
      request<TestSubmitResult>(`/tests/${id}/submit`, {
        method: "POST",
        body: JSON.stringify({ code, timeSpent }),
      }),
    myResults: () => request<TestResult[]>("/tests/results/me"),
  },

  applications: {
    create: (companyId: string, roleTitle: string, coverNote: string) =>
      request<Application>("/applications", {
        method: "POST",
        body: JSON.stringify({ companyId, roleTitle, coverNote }),
      }),
    mine: () => request<Application[]>("/applications/me"),
  },

  health: () => request<{ status: string; timestamp: string }>("/health"),
};

// Types
export interface ScoreMetrics {
  totalCommits: number;
  totalPRs: number;
  codeReviews: number;
  ossContributions: number;
  repoCount: number;
}

export interface TopRepo {
  name: string;
  stars: number;
  language: string;
  description: string;
}

export interface User {
  _id: string;
  githubId: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
  email: string;
  gitScore: number;
  languages: string[];
  topRepos: TopRepo[];
  metrics: ScoreMetrics;
  createdAt: string;
  updatedAt: string;
}

export interface LeaderboardUser {
  _id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  gitScore: number;
  languages: string[];
  metrics: ScoreMetrics;
}

export interface OpenRole {
  title: string;
  level: string;
  location: string;
}

export interface Company {
  _id: string;
  name: string;
  logo: string;
  description: string;
  industry: string;
  size: string;
  techStack: string[];
  openRoles: OpenRole[];
  website: string;
  createdAt: string;
  updatedAt: string;
}

export interface CompaniesResponse {
  companies: Company[];
  total: number;
  page: number;
  totalPages: number;
}

export interface TestCase {
  input: string;
  expectedOutput: string;
  hidden: boolean;
}

export interface CodingTest {
  _id: string;
  title: string;
  description: string;
  category: string;
  difficulty: "easy" | "medium" | "hard";
  timeLimit: number;
  starterCode: string;
  testCases: TestCase[];
}

export interface TestSubmitResult {
  score: number;
  passed: number;
  total: number;
  resultId: string;
}

export interface TestResult {
  _id: string;
  userId: string;
  testId: {
    _id: string;
    title: string;
    category: string;
    difficulty: string;
  };
  code: string;
  score: number;
  passed: number;
  total: number;
  completedAt: string;
  timeSpent: number;
}

export interface Application {
  _id: string;
  userId: string;
  companyId: {
    _id: string;
    name: string;
    industry: string;
    logo: string;
  };
  roleTitle: string;
  status: string;
  coverNote: string;
  appliedAt: string;
}
