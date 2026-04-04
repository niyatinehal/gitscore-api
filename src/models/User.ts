import mongoose, { Schema, Document } from "mongoose";
import type { ScoreMetrics, TopRepo } from "../types";

export interface IUser extends Document {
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
    gitScore: { type: Number, default: 0 },
    languages: [{ type: String }],
    topRepos: [
      {
        name: String,
        stars: Number,
        language: String,
        description: String,
      },
    ],
    metrics: {
      totalCommits: { type: Number, default: 0 },
      totalPRs: { type: Number, default: 0 },
      codeReviews: { type: Number, default: 0 },
      ossContributions: { type: Number, default: 0 },
      repoCount: { type: Number, default: 0 },
    },
    // Stored encrypted in production; used for background re-scoring jobs
    githubToken: { type: String, select: false },
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>("User", UserSchema);
