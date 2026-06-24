export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import GalleryAlbumModel from "@/lib/models/GalleryAlbum";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB();
    const { id } = await params;
    const album = await GalleryAlbumModel.findById(id).lean();
    if (!album) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ album });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    await connectDB();
    const album = await GalleryAlbumModel.findByIdAndUpdate(id, body, { new: true });
    if (!album) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ album });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await connectDB();
    await GalleryAlbumModel.findByIdAndDelete(id);
    return NextResponse.json({ message: "Deleted" });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
