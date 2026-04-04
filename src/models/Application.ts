import mongoose, { Schema, Document } from "mongoose";

export type ApplicationStatus = "pending" | "reviewed" | "interview" | "rejected" | "accepted";

export interface IApplication extends Document {
  userId: mongoose.Types.ObjectId;
  companyId: mongoose.Types.ObjectId;
  roleTitle: string;
  status: ApplicationStatus;
  coverNote: string;
  appliedAt: Date;
}

const ApplicationSchema = new Schema<IApplication>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  companyId: { type: Schema.Types.ObjectId, ref: "Company", required: true },
  roleTitle: { type: String, required: true },
  status: {
    type: String,
    enum: ["pending", "reviewed", "interview", "rejected", "accepted"],
    default: "pending",
  },
  coverNote: { type: String, default: "" },
  appliedAt: { type: Date, default: Date.now },
});

export const Application = mongoose.model<IApplication>("Application", ApplicationSchema);
