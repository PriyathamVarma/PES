import mongoose, { Schema, Document, Model } from "mongoose";

export type ProjectStatus = "DRAFT" | "ACTIVE" | "COMPLETED" | "ARCHIVED";

export interface IProject extends Document {
  title: string;
  slug: string;
  shortDesc: string;
  fullDesc: string;
  featuredImage?: string;
  galleryImages: string[];
  startDate?: Date;
  endDate?: Date;
  location?: string;
  category?: string;
  status: ProjectStatus;
  published: boolean;
  displayOnHomepage: boolean;
  seoTitle?: string;
  seoDesc?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    shortDesc: { type: String, required: true },
    fullDesc: { type: String, required: true },
    featuredImage: { type: String },
    galleryImages: { type: [String], default: [] },
    startDate: { type: Date },
    endDate: { type: Date },
    location: { type: String },
    category: { type: String },
    status: {
      type: String,
      enum: ["DRAFT", "ACTIVE", "COMPLETED", "ARCHIVED"],
      default: "DRAFT",
    },
    published:          { type: Boolean, default: false },
    displayOnHomepage:  { type: Boolean, default: false },
    seoTitle: { type: String },
    seoDesc: { type: String },
  },
  { timestamps: true }
);

const ProjectModel: Model<IProject> =
  mongoose.models.Project || mongoose.model<IProject>("Project", ProjectSchema);

export default ProjectModel;
