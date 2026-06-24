export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import UserModel from "@/lib/models/User";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB();
    const { id } = await params;
    const user = await UserModel.findById(id, { password: 0 }).lean();
    if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ user });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    await connectDB();

    const targetUser = await UserModel.findById(id);
    if (!targetUser) return NextResponse.json({ error: "Not found" }, { status: 404 });

    const allowedFields: Record<string, unknown> = {};
    if (body.role !== undefined) allowedFields.role = body.role;
    if (body.isActive !== undefined) allowedFields.isActive = body.isActive;

    const user = await UserModel.findByIdAndUpdate(id, allowedFields, { new: true, projection: { password: 0 } });
    return NextResponse.json({ user });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
