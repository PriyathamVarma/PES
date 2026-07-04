export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import ContactQueryModel from "@/lib/models/ContactQuery";
import { requireApiAuth, requireAnyAuth } from "@/lib/apiAuth";
import { z } from "zod";

const createSchema = z.object({
  name: z.string().min(1), email: z.string().email(), phone: z.string().optional(),
  subject: z.string().min(1), message: z.string().min(1),
});

export async function GET(req: NextRequest) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const status = searchParams.get("status") || "";
    const query: Record<string, unknown> = {};
    if (search) query.$or = [{ name: { $regex: search, $options: "i" } }, { email: { $regex: search, $options: "i" } }, { subject: { $regex: search, $options: "i" } }];
    if (status) query.status = status;
    const contacts = await ContactQueryModel.find(query).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ contacts });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = createSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    await connectDB();
    const contact = await ContactQueryModel.create(parsed.data);
    return NextResponse.json({ contact }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
