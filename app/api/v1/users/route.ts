export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { requireApiAuth } from "@/lib/apiAuth";
import UserModel from "@/lib/models/User";

export async function GET(req: NextRequest) {
  const auth = await requireApiAuth(["SUPER_ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const role = searchParams.get("role") || "";
    const query: Record<string, unknown> = {};
    if (search) query.$or = [{ name: { $regex: search, $options: "i" } }, { email: { $regex: search, $options: "i" } }];
    if (role) query.role = role;

    const users = await UserModel.find(query, { password: 0 }).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ users });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
