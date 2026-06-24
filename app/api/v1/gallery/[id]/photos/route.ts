export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import GalleryAlbumModel from "@/lib/models/GalleryAlbum";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const { url, caption } = await req.json();
    await connectDB();

    const album = await GalleryAlbumModel.findById(id);
    if (!album) return NextResponse.json({ error: "Not found" }, { status: 404 });

    const order = album.photos.length;
    album.photos.push({ url, caption, order } as unknown as import("@/lib/models/GalleryAlbum").IGalleryPhoto);
    await album.save();

    return NextResponse.json({ album });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const { photoId } = await req.json();
    await connectDB();

    const album = await GalleryAlbumModel.findById(id);
    if (!album) return NextResponse.json({ error: "Not found" }, { status: 404 });

    album.photos = album.photos.filter((p) => String((p as { _id: unknown })._id) !== photoId);
    await album.save();

    return NextResponse.json({ album });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
