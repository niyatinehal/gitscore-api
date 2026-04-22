import mongoose, { Schema, Document } from "mongoose";
import type { ScoreMetrics, TopRepo, TechStackScore, ContributionEntry } from "../types";

export interface IUser extends Document {
  githubId: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
  email: string;
  linkedinUrl: string;
  gitScore: number;
  languages: string[];
  topRepos: TopRepo[];
  metrics: ScoreMetrics;
  techStackScores: TechStackScore[];
  scoreExplanation: string;
  contributionHistory: ContributionEntry[];
  lastScoredAt: Date | null;
  githubToken?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    githubId: { type: String, required: true, unique: true },
    username: { type: String, required: true, unique: true },
    displayName: { type: String, default: "" },
    avatarUrl: { type: String, default: "" },
    bio: { type: String, default: "" },
    email: { type: String, default: "" },
    linkedinUrl: { type: String, default: "" },

    // Overall GitScore (0–100)
    gitScore: { type: Number, default: 0 },

    // Top programming languages derived from repos
    languages: [{ type: String }],

    // Top repositories with metadata
    topRepos: [
      {
        name: String,
        stars: Number,
        language: String,
        description: String,
        url: String,
        forks: Number,
        isFork: Boolean,
      },
    ],

    // Aggregate GitHub activity metrics
    metrics: {
      totalCommits: { type: Number, default: 0 },
      totalPRs: { type: Number, default: 0 },
      codeReviews: { type: Number, default: 0 },
      ossContributions: { type: Number, default: 0 },
      repoCount: { type: Number, default: 0 },
    },

    // Per-stack scores (e.g., React: 72, Python: 85)
    techStackScores: [
      {
        stack: { type: String, required: true },
        score: { type: Number, required: true },
        repoCount: { type: Number, default: 0 },
      },
    ],

    // Human-readable explanation of how the score was derived
    scoreExplanation: { type: String, default: "" },

    // Monthly contribution data for the profile timeline chart
    contributionHistory: [
      {
        month: { type: String, required: true }, // "2026-01"
        commits: { type: Number, default: 0 },
        prs: { type: Number, default: 0 },
        reviews: { type: Number, default: 0 },
      },
    ],

    // When scoring was last run — used by the re-scoring cron
    lastScoredAt: { type: Date, default: null },

    // Stored encrypted in production; used for background re-scoring jobs
    githubToken: { type: String, select: false },
  },
  { timestamps: true }
);

// Indexes for leaderboard queries and company-side search
UserSchema.index({ gitScore: -1 });
UserSchema.index({ languages: 1 });
UserSchema.index({ "techStackScores.stack": 1, "techStackScores.score": -1 });
UserSchema.index({ lastScoredAt: 1 }); // find stale profiles for re-scoring

export const User = mongoose.model<IUser>("User", UserSchema);
