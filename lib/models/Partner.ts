import mongoose, { Schema, Document, Model } from "mongoose";

export interface IPartner extends Document {
  sectionId: mongoose.Types.ObjectId;
  name: string;
  logoUrl: string;
  websiteUrl?: string;
  description?: string;
  location?: string;
  displayOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const PartnerSchema = new Schema<IPartner>(
  {
    sectionId:    { type: Schema.Types.ObjectId, ref: "PartnerSection", required: true },
    name:         { type: String, required: true },
    logoUrl:      { type: String, required: true },
    websiteUrl:   { type: String },
    description:  { type: String },
    location:     { type: String },
    displayOrder: { type: Number, default: 0 },
    isActive:     { type: Boolean, default: true },
  },
  { timestamps: true }
);

const PartnerModel: Model<IPartner> =
  mongoose.models.Partner ||
  mongoose.model<IPartner>("Partner", PartnerSchema);

export default PartnerModel;
