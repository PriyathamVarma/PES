export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getIronSession } from "iron-session";
import { connectDB } from "@/lib/mongodb";
import TaskModel from "@/lib/models/Task";
import { sessionOptions, type SessionData } from "@/lib/session";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status") || "";
    const assignedTo = searchParams.get("assignedTo") || "";

    const query: Record<string, unknown> = {};
    if (status) query.status = status;
    if (assignedTo) query.assignedToId = assignedTo;

    const tasks = await TaskModel.find(query).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ tasks });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);

    await connectDB();
    const task = await TaskModel.create({
      ...body,
      createdById: session.userId,
      assignedToId: body.assignedToId || undefined,
      projectId: body.projectId || undefined,
      dueDate: body.dueDate ? new Date(body.dueDate) : undefined,
    });
    return NextResponse.json({ task }, { status: 201 });
  } catch (err) {
    console.error("POST /api/v1/tasks:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
