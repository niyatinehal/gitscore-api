import mongoose, { Schema, Document } from "mongoose";

export interface ITestResult extends Document {
  userId: mongoose.Types.ObjectId;
  testId: mongoose.Types.ObjectId;
  code: string;
  score: number;
  passed: number;
  total: number;
  completedAt: Date;
  timeSpent: number;
}

const TestResultSchema = new Schema<ITestResult>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  testId: { type: Schema.Types.ObjectId, ref: "CodingTest", required: true },
  code: { type: String, required: true },
  score: { type: Number, required: true },
  passed: { type: Number, required: true },
  total: { type: Number, required: true },
  completedAt: { type: Date, default: Date.now },
  timeSpent: { type: Number, required: true },
});

export const TestResult = mongoose.model<ITestResult>("TestResult", TestResultSchema);
