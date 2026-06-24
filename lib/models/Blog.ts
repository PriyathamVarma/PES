import mongoose, { Schema, Document, Model } from "mongoose";

export type BlogStatus = "DRAFT" | "PUBLISHED";

export interface IBlog extends Document {
  title: string;
  slug: string;
  coverImage?: string;
  excerpt?: string;
  content: string;
  userId?: string;
  authorName: string;
  category?: string;
  tags: string[];
  status: BlogStatus;
  featured: boolean;
  seoTitle?: string;
  seoDesc?: string;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const BlogSchema = new Schema<IBlog>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    coverImage: { type: String },
    excerpt: { type: String },
    content: { type: String, required: true, default: "" },
    userId: { type: String },
    authorName: { type: String, required: true },
    category: { type: String },
    tags: { type: [String], default: [] },
    status: {
      type: String,
      enum: ["DRAFT", "PUBLISHED"],
      default: "DRAFT",
    },
    featured: { type: Boolean, default: false },
    seoTitle: { type: String },
    seoDesc: { type: String },
    publishedAt: { type: Date },
  },
  { timestamps: true }
);

const BlogModel: Model<IBlog> =
  mongoose.models.Blog || mongoose.model<IBlog>("Blog", BlogSchema);

export default BlogModel;
