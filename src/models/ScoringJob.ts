import mongoose, { Schema, Document } from "mongoose";

export type ScoringJobStatus = "pending" | "running" | "completed" | "failed";
export type ScoringJobTrigger = "manual" | "cron" | "oauth_connect";

export interface IScoringJob extends Document {
  userId: mongoose.Types.ObjectId;
  status: ScoringJobStatus;
  trigger: ScoringJobTrigger;
  scoreBefore: number | null;
  scoreAfter: number | null;
  error: string;
  startedAt: Date | null;
  completedAt: Date | null;
  createdAt: Date;
}

const ScoringJobSchema = new Schema<IScoringJob>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    status: {
      type: String,
      enum: ["pending", "running", "completed", "failed"],
      default: "pending",
    },
    trigger: {
      type: String,
      enum: ["manual", "cron", "oauth_connect"],
      required: true,
    },
    scoreBefore: { type: Number, default: null },
    scoreAfter: { type: Number, default: null },
    error: { type: String, default: "" },
    startedAt: { type: Date, default: null },
    completedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

// Find pending jobs to process; find a user's job history
ScoringJobSchema.index({ status: 1, createdAt: 1 });
ScoringJobSchema.index({ userId: 1, createdAt: -1 });

export const ScoringJob = mongoose.model<IScoringJob>("ScoringJob", ScoringJobSchema);
