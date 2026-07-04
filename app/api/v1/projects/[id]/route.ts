export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import ProjectModel from "@/lib/models/Project";
import { requireApiAuth } from "@/lib/apiAuth";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    await connectDB();
    const { id } = await params;
    const project = await ProjectModel.findById(id).lean();
    if (!project) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ project });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const { id } = await params;
    const body = await req.json();
    await connectDB();

    const update: Record<string, unknown> = { ...body };
    if (body.startDate) update.startDate = new Date(body.startDate);
    if (body.endDate) update.endDate = new Date(body.endDate);
    if (body.published && body.status === "DRAFT") update.status = "ACTIVE";

    const project = await ProjectModel.findByIdAndUpdate(id, update, { new: true });
    if (!project) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ project });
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
    await ProjectModel.findByIdAndDelete(id);
    return NextResponse.json({ message: "Deleted" });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
