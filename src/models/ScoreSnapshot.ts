import mongoose, { Schema, Document } from "mongoose";
import type { ScoreMetrics } from "../types";

export interface IScoreSnapshot extends Document {
  userId: mongoose.Types.ObjectId;
  gitScore: number;
  metrics: ScoreMetrics;
  techStackScores: { stack: string; score: number }[];
  calculatedAt: Date;
}

const ScoreSnapshotSchema = new Schema<IScoreSnapshot>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  gitScore: { type: Number, required: true },
  metrics: {
    totalCommits: { type: Number, default: 0 },
    totalPRs: { type: Number, default: 0 },
    codeReviews: { type: Number, default: 0 },
    ossContributions: { type: Number, default: 0 },
    repoCount: { type: Number, default: 0 },
  },
  techStackScores: [
    {
      stack: { type: String, required: true },
      score: { type: Number, required: true },
    },
  ],
  calculatedAt: { type: Date, default: Date.now },
});

// Query a user's score timeline, newest first
ScoreSnapshotSchema.index({ userId: 1, calculatedAt: -1 });

export const ScoreSnapshot = mongoose.model<IScoreSnapshot>("ScoreSnapshot", ScoreSnapshotSchema);
