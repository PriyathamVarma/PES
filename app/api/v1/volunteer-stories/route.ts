export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import VolunteerStoryModel from "@/lib/models/VolunteerStory";
import { requireApiAuth } from "@/lib/apiAuth";
import { extractYouTubeId } from "@/lib/youtubeUtils";
import { z } from "zod";

const schema = z.object({
  volunteerName: z.string().min(1),
  role:          z.string().optional(),
  youtubeUrl:    z.string().min(1),
  description:   z.string().optional(),
  displayOrder:  z.number().optional(),
  isActive:      z.boolean().optional(),
});

export async function GET() {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    await connectDB();
    const stories = await VolunteerStoryModel.find().sort({ displayOrder: 1, createdAt: -1 }).lean();
    return NextResponse.json({ stories });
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

    const videoId = extractYouTubeId(parsed.data.youtubeUrl);
    if (!videoId) return NextResponse.json({ error: "Invalid YouTube URL" }, { status: 400 });

    await connectDB();
    const story = await VolunteerStoryModel.create({ ...parsed.data, videoId });
    return NextResponse.json({ story }, { status: 201 });
  } catch (err) {
    console.error("POST /api/v1/volunteer-stories:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
