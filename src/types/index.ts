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

export interface GitHubUserResponse {
  id: number;
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  email: string | null;
}

export interface GitHubTokenResponse {
  access_token?: string;
  error?: string;
  error_description?: string;
}
