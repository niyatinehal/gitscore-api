import mongoose, { Schema, Document } from "mongoose";

export interface IOpenRole {
  title: string;
  level: string;
  location: string;
}

export interface ICompany extends Document {
  name: string;
  logo: string;
  description: string;
  industry: string;
  size: "startup" | "small" | "medium" | "large" | "enterprise";
  techStack: string[];
  openRoles: IOpenRole[];
  website: string;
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
      },
    ],
    website: { type: String, default: "" },
  },
  { timestamps: true }
);

export const Company = mongoose.model<ICompany>("Company", CompanySchema);
