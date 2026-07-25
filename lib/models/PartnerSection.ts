import mongoose, { Schema, Document, Model } from "mongoose";

export interface IPartnerSection extends Document {
  title: string;
  description: string;
  slug: string;
  displayOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const PartnerSectionSchema = new Schema<IPartnerSection>(
  {
    title:        { type: String, required: true },
    description:  { type: String, default: "" },
    slug:         { type: String, required: true, unique: true },
    displayOrder: { type: Number, default: 0 },
    isActive:     { type: Boolean, default: true },
  },
  { timestamps: true }
);

const PartnerSectionModel: Model<IPartnerSection> =
  mongoose.models.PartnerSection ||
  mongoose.model<IPartnerSection>("PartnerSection", PartnerSectionSchema);

export default PartnerSectionModel;
