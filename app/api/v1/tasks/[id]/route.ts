export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import TaskModel from "@/lib/models/Task";
import { requireApiAuth, requireAnyAuth } from "@/lib/apiAuth";
import mongoose from "mongoose";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireAnyAuth();
  if (!auth.ok) return auth.response;
  try {
    await connectDB();
    const { id } = await params;
    const task = await TaskModel.findById(id).lean();
    if (!task) return NextResponse.json({ error: "Not found" }, { status: 404 });

    // Volunteers can only view their own tasks
    if (auth.session.role === "VOLUNTEER" && String(task.assignedToId) !== auth.session.userId) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    return NextResponse.json({ task });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireAnyAuth();
  if (!auth.ok) return auth.response;
  try {
    const { id } = await params;
    const body = await req.json();
    await connectDB();

    const task = await TaskModel.findById(id);
    if (!task) return NextResponse.json({ error: "Not found" }, { status: 404 });

    // Volunteers can only update their own tasks, and only status/completion fields
    if (auth.session.role === "VOLUNTEER") {
      if (String(task.assignedToId) !== auth.session.userId) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
      // Restrict which fields volunteers can update
      const { status, completionReport, completionFiles, comment, commentAuthor, commentFiles } = body;
      Object.assign(body, {}); // clear
      if (status !== undefined)            body.status            = status;
      if (completionReport !== undefined)  body.completionReport  = completionReport;
      if (completionFiles !== undefined)   body.completionFiles   = completionFiles;
      if (comment !== undefined)           body.comment           = comment;
      if (commentAuthor !== undefined)     body.commentAuthor     = commentAuthor;
      if (commentFiles !== undefined)      body.commentFiles      = commentFiles;
    }

    if (body.comment) {
      task.comments.push({
        userId:    new mongoose.Types.ObjectId() as unknown as mongoose.Types.ObjectId,
        userName:  body.commentAuthor || auth.session.name || "User",
        content:   body.comment,
        files:     body.commentFiles || [],
        createdAt: new Date(),
        _id:       new mongoose.Types.ObjectId(),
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
  const auth = await requireApiAuth(["SUPER_ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const { id } = await params;
    await connectDB();
    await TaskModel.findByIdAndDelete(id);
    return NextResponse.json({ message: "Deleted" });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
