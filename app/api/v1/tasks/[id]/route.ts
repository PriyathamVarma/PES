export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import TaskModel from "@/lib/models/Task";
import mongoose from "mongoose";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB();
    const { id } = await params;
    const task = await TaskModel.findById(id).lean();
    if (!task) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ task });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    await connectDB();

    const task = await TaskModel.findById(id);
    if (!task) return NextResponse.json({ error: "Not found" }, { status: 404 });

    if (body.comment) {
      task.comments.push({
        userId: new mongoose.Types.ObjectId() as unknown as mongoose.Types.ObjectId,
        userName: body.commentAuthor || "Admin",
        content: body.comment,
        files: body.commentFiles || [],
        createdAt: new Date(),
        _id: new mongoose.Types.ObjectId(),
      });
      delete body.comment;
      delete body.commentAuthor;
      delete body.commentFiles;
    }

    Object.assign(task, body);
    if (body.dueDate) task.dueDate = new Date(body.dueDate);
    await task.save();

    return NextResponse.json({ task });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await connectDB();
    await TaskModel.findByIdAndDelete(id);
    return NextResponse.json({ message: "Deleted" });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
