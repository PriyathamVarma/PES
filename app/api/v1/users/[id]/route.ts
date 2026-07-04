export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import UserModel from "@/lib/models/User";
import { requireApiAuth } from "@/lib/apiAuth";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN"]);
  if (!auth.ok) return auth.response;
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

const SUPER_ADMIN_EMAIL = "admin@gmail.com";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const { id } = await params;
    const body = await req.json();
    await connectDB();

    const targetUser = await UserModel.findById(id);
    if (!targetUser) return NextResponse.json({ error: "Not found" }, { status: 404 });

    // The Super Admin account is immutable — no one can change its role or status
    if (targetUser.email === SUPER_ADMIN_EMAIL) {
      return NextResponse.json({ error: "The Super Admin account cannot be modified." }, { status: 403 });
    }

    // No one can be promoted to Super Admin through the API
    if (body.role === "SUPER_ADMIN") {
      return NextResponse.json({ error: "Cannot assign the Super Admin role." }, { status: 403 });
    }

    const allowedFields: Record<string, unknown> = {};
    if (body.role !== undefined) allowedFields.role = body.role;
    if (body.isActive !== undefined) allowedFields.isActive = body.isActive;

    const user = await UserModel.findByIdAndUpdate(id, allowedFields, { new: true, projection: { password: 0 } });
    return NextResponse.json({ user });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
