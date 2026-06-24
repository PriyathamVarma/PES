import mongoose, { Schema, Document, Model } from "mongoose";

export type TaskStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED" | "REJECTED";
export type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export interface ITaskComment {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  userName: string;
  content: string;
  files: string[];
  createdAt: Date;
}

export interface ITask extends Document {
  title: string;
  description?: string;
  projectId?: mongoose.Types.ObjectId;
  assignedToId?: mongoose.Types.ObjectId;
  assignedToName?: string;
  createdById: mongoose.Types.ObjectId;
  dueDate?: Date;
  priority: TaskPriority;
  status: TaskStatus;
  instructions?: string;
  files: string[];
  completionReport?: string;
  completionFiles: string[];
  comments: ITaskComment[];
  createdAt: Date;
  updatedAt: Date;
}

const TaskCommentSchema = new Schema<ITaskComment>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    userName: { type: String, required: true },
    content: { type: String, required: true },
    files: { type: [String], default: [] },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const TaskSchema = new Schema<ITask>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String },
    projectId: { type: Schema.Types.ObjectId, ref: "Project" },
    assignedToId: { type: Schema.Types.ObjectId, ref: "User" },
    assignedToName: { type: String },
    createdById: { type: Schema.Types.ObjectId, ref: "User", required: true },
    dueDate: { type: Date },
    priority: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH", "URGENT"],
      default: "MEDIUM",
    },
    status: {
      type: String,
      enum: ["PENDING", "IN_PROGRESS", "COMPLETED", "REJECTED"],
      default: "PENDING",
    },
    instructions: { type: String },
    files: { type: [String], default: [] },
    completionReport: { type: String },
    completionFiles: { type: [String], default: [] },
    comments: { type: [TaskCommentSchema], default: [] },
  },
  { timestamps: true }
);

const TaskModel: Model<ITask> =
  mongoose.models.Task || mongoose.model<ITask>("Task", TaskSchema);

export default TaskModel;
