export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import TaskModel from "@/lib/models/Task";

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
    await connectDB();
    const task = await TaskModel.create({
      ...body,
      dueDate: body.dueDate ? new Date(body.dueDate) : undefined,
    });
    return NextResponse.json({ task }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
