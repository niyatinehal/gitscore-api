import mongoose, { Schema, Document } from "mongoose";

export type CompanyUserRole = "admin" | "recruiter" | "viewer";

export interface ICompanyUser extends Document {
  email: string;
  passwordHash: string;
  companyId: mongoose.Types.ObjectId;
  role: CompanyUserRole;
  name: string;
  isActive: boolean;
  lastLoginAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const CompanyUserSchema = new Schema<ICompanyUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    companyId: { type: Schema.Types.ObjectId, ref: "Company", required: true },
    role: {
      type: String,
      enum: ["admin", "recruiter", "viewer"],
      default: "recruiter",
    },
    name: { type: String, required: true },
    isActive: { type: Boolean, default: true },
    lastLoginAt: { type: Date, default: null },
  },
  { timestamps: true }
);

CompanyUserSchema.index({ companyId: 1 });

export const CompanyUser = mongoose.model<ICompanyUser>("CompanyUser", CompanyUserSchema);
