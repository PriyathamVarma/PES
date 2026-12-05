import mongoose, { Document, Model, Schema } from "mongoose";

export interface IFocusAreaColor {
  slug: string;
  color: string;
  soft: string;
  heroImage?: string;
}

export interface ISiteSettings extends Document {
  key: string;
  focusAreas: IFocusAreaColor[];
}

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    key: { type: String, unique: true, required: true, default: "default" },
    focusAreas: {
      type: [
        {
          _id: false,
          slug: { type: String, required: true },
          color: { type: String, required: true },
          soft: { type: String, required: true },
          heroImage: { type: String },
        },
      ],
      default: [],
    },
  },
  { timestamps: true }
);

const SiteSettingsModel: Model<ISiteSettings> =
  mongoose.models.SiteSettings || mongoose.model<ISiteSettings>("SiteSettings", SiteSettingsSchema);

export default SiteSettingsModel;
