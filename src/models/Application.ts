import mongoose, { Schema, Document } from "mongoose";

export type ApplicationStatus = "pending" | "reviewed" | "interview" | "rejected" | "accepted";

export interface IApplication extends Document {
  userId: mongoose.Types.ObjectId;
  companyId: mongoose.Types.ObjectId;
  roleTitle: string;
  status: ApplicationStatus;
  coverNote: string;
  appliedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ApplicationSchema = new Schema<IApplication>(
  {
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
  },
  { timestamps: true }
);

// Prevent duplicate applications for the same role at the same company
ApplicationSchema.index({ userId: 1, companyId: 1, roleTitle: 1 }, { unique: true });
ApplicationSchema.index({ companyId: 1, status: 1 });

export const Application = mongoose.model<IApplication>("Application", ApplicationSchema);
