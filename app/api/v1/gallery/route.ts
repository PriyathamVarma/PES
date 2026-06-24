export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import GalleryAlbumModel from "@/lib/models/GalleryAlbum";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const query: Record<string, unknown> = {};
    if (search) query.name = { $regex: search, $options: "i" };
    const albums = await GalleryAlbumModel.find(query).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ albums });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    await connectDB();
    const existing = await GalleryAlbumModel.findOne({ slug: body.slug });
    if (existing) return NextResponse.json({ error: "Slug already exists" }, { status: 409 });
    const album = await GalleryAlbumModel.create(body);
    return NextResponse.json({ album }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
