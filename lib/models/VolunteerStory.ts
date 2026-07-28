import mongoose, { Schema, Document, Model } from "mongoose";

export interface IVolunteerStory extends Document {
  volunteerName: string;
  role?:         string;
  youtubeUrl:    string;
  videoId:       string;
  description?:  string;
  displayOrder:  number;
  isActive:      boolean;
  createdAt:     Date;
  updatedAt:     Date;
}

const VolunteerStorySchema = new Schema<IVolunteerStory>(
  {
    volunteerName: { type: String, required: true },
    role:          { type: String },
    youtubeUrl:    { type: String, required: true },
    videoId:       { type: String, required: true },
    description:   { type: String },
    displayOrder:  { type: Number, default: 0 },
    isActive:      { type: Boolean, default: true },
  },
  { timestamps: true }
);

const VolunteerStoryModel: Model<IVolunteerStory> =
  mongoose.models.VolunteerStory ||
  mongoose.model<IVolunteerStory>("VolunteerStory", VolunteerStorySchema);

export default VolunteerStoryModel;
