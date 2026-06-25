import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAnnouncement extends Document {
  title: string;
  content: string;
  showInMarquee: boolean;
  isActive: boolean;
  order: number;
  link?: string;
  createdAt: Date;
  updatedAt: Date;
}

const AnnouncementSchema = new Schema<IAnnouncement>(
  {
    title:         { type: String, required: true },
    content:       { type: String, default: "" },
    showInMarquee: { type: Boolean, default: true },
    isActive:      { type: Boolean, default: true },
    order:         { type: Number, default: 0 },
    link:          { type: String },
  },
  { timestamps: true }
);

const AnnouncementModel: Model<IAnnouncement> =
  mongoose.models.Announcement ||
  mongoose.model<IAnnouncement>("Announcement", AnnouncementSchema);

export default AnnouncementModel;
