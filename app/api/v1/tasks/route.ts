export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import TaskModel from "@/lib/models/Task";
import { requireApiAuth, requireAnyAuth } from "@/lib/apiAuth";

export async function GET(req: NextRequest) {
  const auth = await requireAnyAuth();
  if (!auth.ok) return auth.response;
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const status     = searchParams.get("status")     || "";
    const assignedTo = searchParams.get("assignedTo") || "";

    const query: Record<string, unknown> = {};
    if (status) query.status = status;
    if (assignedTo) query.assignedToId = assignedTo;

    // Volunteers can only see their own tasks
    if (auth.session.role === "VOLUNTEER") {
      query.assignedToId = auth.session.userId;
    }

    const tasks = await TaskModel.find(query).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ tasks });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const body = await req.json();
    await connectDB();
    const task = await TaskModel.create({
      ...body,
      createdById:  auth.session.userId,
      assignedToId: body.assignedToId || undefined,
      projectId:    body.projectId    || undefined,
      dueDate:      body.dueDate ? new Date(body.dueDate) : undefined,
    });
    return NextResponse.json({ task }, { status: 201 });
  } catch (err) {
    console.error("POST /api/v1/tasks:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
