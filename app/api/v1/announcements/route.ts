export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import AnnouncementModel from "@/lib/models/Announcement";
import { requireApiAuth } from "@/lib/apiAuth";
import { z } from "zod";

const schema = z.object({
  title:         z.string().min(1),
  content:       z.string().optional(),
  showInMarquee: z.boolean().optional(),
  isActive:      z.boolean().optional(),
  order:         z.number().optional(),
  link:          z.string().optional(),
});

export async function GET(req: NextRequest) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const marqueeOnly = searchParams.get("marquee") === "true";
    const activeOnly  = searchParams.get("active")  !== "false";

    const query: Record<string, unknown> = {};
    if (marqueeOnly) query.showInMarquee = true;
    if (activeOnly)  query.isActive = true;

    const announcements = await AnnouncementModel
      .find(query)
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return NextResponse.json({ announcements });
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
    if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    await connectDB();
    const announcement = await AnnouncementModel.create(parsed.data);
    return NextResponse.json({ announcement }, { status: 201 });
  } catch (err) {
    console.error("POST /api/v1/announcements:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
