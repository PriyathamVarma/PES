export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import PartnerModel from "@/lib/models/Partner";
import PartnerSectionModel from "@/lib/models/PartnerSection";
import { requireApiAuth } from "@/lib/apiAuth";
import { z } from "zod";

const schema = z.object({
  sectionId:    z.string().min(1),
  name:         z.string().min(1),
  logoUrl:      z.string().min(1),
  websiteUrl:   z.string().url().optional().or(z.literal("")),
  description:  z.string().optional(),
  location:     z.string().optional(),
  displayOrder: z.number().optional(),
  isActive:     z.boolean().optional(),
});

export async function GET(req: NextRequest) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    await connectDB();
    const sectionId = new URL(req.url).searchParams.get("sectionId");
    const query = sectionId ? { sectionId } : {};
    const partners = await PartnerModel.find(query).sort({ displayOrder: 1, name: 1 }).lean();
    return NextResponse.json({ partners });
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
    const section = await PartnerSectionModel.findById(parsed.data.sectionId);
    if (!section) return NextResponse.json({ error: "Section not found" }, { status: 404 });
    const data = { ...parsed.data, websiteUrl: parsed.data.websiteUrl || undefined };
    const partner = await PartnerModel.create(data);
    return NextResponse.json({ partner }, { status: 201 });
  } catch (err) {
    console.error("POST /api/v1/partners:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
