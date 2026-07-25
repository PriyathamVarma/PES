export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import PartnerSectionModel from "@/lib/models/PartnerSection";
import PartnerModel from "@/lib/models/Partner";
import { requireApiAuth } from "@/lib/apiAuth";
import { z } from "zod";

const schema = z.object({
  title:        z.string().min(1),
  description:  z.string().optional(),
  slug:         z.string().min(1).regex(/^[a-z0-9-]+$/),
  displayOrder: z.number().optional(),
  isActive:     z.boolean().optional(),
});

export async function GET(req: NextRequest) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    await connectDB();
    const withPartners = new URL(req.url).searchParams.get("withPartners") === "true";
    const sections = await PartnerSectionModel.find().sort({ displayOrder: 1, createdAt: 1 }).lean();
    if (!withPartners) return NextResponse.json({ sections });
    const partners = await PartnerModel.find().sort({ displayOrder: 1, name: 1 }).lean();
    const map = new Map<string, typeof partners>();
    for (const p of partners) {
      const sid = String(p.sectionId);
      if (!map.has(sid)) map.set(sid, []);
      map.get(sid)!.push(p);
    }
    const result = sections.map((s) => ({
      ...s,
      _id: String(s._id),
      partners: (map.get(String(s._id)) ?? []).map((p) => ({ ...p, _id: String(p._id), sectionId: String(p.sectionId) })),
    }));
    return NextResponse.json({ sections: result });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid input", details: parsed.error.flatten() }, { status: 400 });
    await connectDB();
    const existing = await PartnerSectionModel.findOne({ slug: parsed.data.slug });
    if (existing) return NextResponse.json({ error: "Slug already in use" }, { status: 409 });
    const section = await PartnerSectionModel.create(parsed.data);
    return NextResponse.json({ section }, { status: 201 });
  } catch (err) {
    console.error("POST /api/v1/partner-sections:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
