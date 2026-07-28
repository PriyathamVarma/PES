export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import VolunteerStoryModel from "@/lib/models/VolunteerStory";
import { requireApiAuth } from "@/lib/apiAuth";
import { extractYouTubeId } from "@/lib/youtubeUtils";
import { z } from "zod";

const schema = z.object({
  volunteerName: z.string().min(1).optional(),
  role:          z.string().optional(),
  youtubeUrl:    z.string().min(1).optional(),
  description:   z.string().optional(),
  displayOrder:  z.number().optional(),
  isActive:      z.boolean().optional(),
});

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const { id } = await params;
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });

    const update: Record<string, unknown> = { ...parsed.data };
    if (parsed.data.youtubeUrl) {
      const videoId = extractYouTubeId(parsed.data.youtubeUrl);
      if (!videoId) return NextResponse.json({ error: "Invalid YouTube URL" }, { status: 400 });
      update.videoId = videoId;
    }

    await connectDB();
    const story = await VolunteerStoryModel.findByIdAndUpdate(id, update, { new: true });
    if (!story) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ story });
  } catch (err) {
    console.error("PUT /api/v1/volunteer-stories/[id]:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const { id } = await params;
    await connectDB();
    const story = await VolunteerStoryModel.findByIdAndDelete(id);
    if (!story) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
