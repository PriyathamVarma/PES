export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import PartnerSectionModel from "@/lib/models/PartnerSection";
import PartnerModel from "@/lib/models/Partner";
import { requireApiAuth } from "@/lib/apiAuth";
import { z } from "zod";

const schema = z.object({
  title:        z.string().min(1).optional(),
  description:  z.string().optional(),
  slug:         z.string().min(1).regex(/^[a-z0-9-]+$/).optional(),
  displayOrder: z.number().optional(),
  isActive:     z.boolean().optional(),
});

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const { id } = await params;
    await connectDB();
    const section = await PartnerSectionModel.findById(id).lean();
    if (!section) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ section });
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
    if (parsed.data.slug) {
      const conflict = await PartnerSectionModel.findOne({ slug: parsed.data.slug, _id: { $ne: id } });
      if (conflict) return NextResponse.json({ error: "Slug already in use" }, { status: 409 });
    }
    const section = await PartnerSectionModel.findByIdAndUpdate(id, parsed.data, { new: true });
    if (!section) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ section });
  } catch (err) {
    console.error("PUT /api/v1/partner-sections/[id]:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const { id } = await params;
    await connectDB();
    const section = await PartnerSectionModel.findByIdAndDelete(id);
    if (!section) return NextResponse.json({ error: "Not found" }, { status: 404 });
    await PartnerModel.deleteMany({ sectionId: id });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/v1/partner-sections/[id]:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
