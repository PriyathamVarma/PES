import mongoose, { Schema, Document, Model } from "mongoose";

export type NotificationType =
  | "NEW_REGISTRATION"
  | "NEW_CONTACT_QUERY"
  | "TASK_ASSIGNED"
  | "TASK_COMPLETED"
  | "BLOG_PUBLISHED"
  | "PROJECT_PUBLISHED";

export interface INotification extends Document {
  userId: mongoose.Types.ObjectId;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
}

const NotificationSchema = new Schema<INotification>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    type: {
      type: String,
      enum: [
        "NEW_REGISTRATION",
        "NEW_CONTACT_QUERY",
        "TASK_ASSIGNED",
        "TASK_COMPLETED",
        "BLOG_PUBLISHED",
        "PROJECT_PUBLISHED",
      ],
      required: true,
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const NotificationModel: Model<INotification> =
  mongoose.models.Notification ||
  mongoose.model<INotification>("Notification", NotificationSchema);

export default NotificationModel;
