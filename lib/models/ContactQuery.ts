import mongoose, { Schema, Document, Model } from "mongoose";

export type QueryStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED";

export interface IContactQuery extends Document {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: QueryStatus;
  assigneeId?: mongoose.Types.ObjectId;
  internalNote?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ContactQuerySchema = new Schema<IContactQuery>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, trim: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ["OPEN", "IN_PROGRESS", "RESOLVED"],
      default: "OPEN",
    },
    assigneeId: { type: Schema.Types.ObjectId, ref: "User" },
    internalNote: { type: String },
  },
  { timestamps: true }
);

const ContactQueryModel: Model<IContactQuery> =
  mongoose.models.ContactQuery ||
  mongoose.model<IContactQuery>("ContactQuery", ContactQuerySchema);

export default ContactQueryModel;
