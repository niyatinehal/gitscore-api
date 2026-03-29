import mongoose, { Schema, Document } from "mongoose";

export interface ICodingTest extends Document {
  title: string;
  description: string;
  category: string;
  difficulty: "easy" | "medium" | "hard";
  timeLimit: number;
  starterCode: string;
  testCases: {
    input: string;
    expectedOutput: string;
    hidden: boolean;
  }[];
  createdAt: Date;
}

const CodingTestSchema = new Schema<ICodingTest>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      required: true,
    },
    timeLimit: { type: Number, required: true },
    starterCode: { type: String, default: "" },
    testCases: [
      {
        input: { type: String, required: true },
        expectedOutput: { type: String, required: true },
        hidden: { type: Boolean, default: false },
      },
    ],
  },
  { timestamps: true }
);

export const CodingTest = mongoose.model<ICodingTest>("CodingTest", CodingTestSchema);
