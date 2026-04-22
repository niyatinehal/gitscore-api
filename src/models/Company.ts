import mongoose, { Schema, Document, Types } from "mongoose";

export type CompanySize = "startup" | "small" | "medium" | "large" | "enterprise";

export interface IOpenRole extends Types.Subdocument {
  title: string;
  level: string;
  location: string;
  minScore: number;
  requiredStacks: string[];
  isActive: boolean;
}

export interface ICompany extends Document {
  name: string;
  logo: string;
  description: string;
  industry: string;
  size: CompanySize;
  techStack: string[];
  openRoles: Types.DocumentArray<IOpenRole>;
  website: string;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CompanySchema = new Schema<ICompany>(
  {
    name: { type: String, required: true },
    logo: { type: String, default: "" },
    description: { type: String, default: "" },
    industry: { type: String, required: true },
    size: {
      type: String,
      enum: ["startup", "small", "medium", "large", "enterprise"],
      required: true,
    },
    techStack: [{ type: String }],
    openRoles: [
      {
        title: { type: String, required: true },
        level: { type: String, required: true },
        location: { type: String, required: true },
        minScore: { type: Number, default: 0 },
        requiredStacks: [{ type: String }],
        isActive: { type: Boolean, default: true },
      },
    ],
    website: { type: String, default: "" },
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Indexes for company-side search & filtering
CompanySchema.index({ industry: 1 });
CompanySchema.index({ size: 1 });
CompanySchema.index({ techStack: 1 });
CompanySchema.index({ name: "text", description: "text" });

export const Company = mongoose.model<ICompany>("Company", CompanySchema);
