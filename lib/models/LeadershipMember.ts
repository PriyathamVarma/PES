import mongoose, { Document, Model, Schema } from "mongoose";

export interface ILeadershipMember extends Document {
  title: string;
  role?: string;
  description?: string;
  image: string;
  displayOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const LeadershipMemberSchema = new Schema<ILeadershipMember>(
  {
    title: { type: String, required: true, trim: true },
    role: { type: String, trim: true },
    description: { type: String, trim: true },
    image: { type: String, required: true },
    displayOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const LeadershipMemberModel: Model<ILeadershipMember> =
  mongoose.models.LeadershipMember || mongoose.model<ILeadershipMember>("LeadershipMember", LeadershipMemberSchema);

export default LeadershipMemberModel;
