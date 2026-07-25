export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import PartnerModel from "@/lib/models/Partner";
import { requireApiAuth } from "@/lib/apiAuth";
import { z } from "zod";

const schema = z.object({
  name:         z.string().min(1).optional(),
  logoUrl:      z.string().min(1).optional(),
  websiteUrl:   z.string().url().optional().or(z.literal("")),
  description:  z.string().optional(),
  location:     z.string().optional(),
  displayOrder: z.number().optional(),
  isActive:     z.boolean().optional(),
});

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const { id } = await params;
    await connectDB();
    const partner = await PartnerModel.findById(id).lean();
    if (!partner) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ partner });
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
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    await connectDB();
    const data = { ...parsed.data, websiteUrl: parsed.data.websiteUrl || undefined };
    const partner = await PartnerModel.findByIdAndUpdate(id, data, { new: true });
    if (!partner) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ partner });
  } catch (err) {
    console.error("PUT /api/v1/partners/[id]:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const { id } = await params;
    await connectDB();
    const partner = await PartnerModel.findByIdAndDelete(id);
    if (!partner) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/v1/partners/[id]:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
