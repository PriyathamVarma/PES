export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import GalleryAlbumModel from "@/lib/models/GalleryAlbum";
import { requireApiAuth } from "@/lib/apiAuth";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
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
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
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

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const { id } = await params;
    const { photoId, caption } = await req.json();
    await connectDB();
    const album = await GalleryAlbumModel.findById(id);
    if (!album) return NextResponse.json({ error: "Not found" }, { status: 404 });
    const photo = album.photos.find((item) => String(item._id) === photoId);
    if (!photo) return NextResponse.json({ error: "Photo not found" }, { status: 404 });
    photo.caption = typeof caption === "string" ? caption : "";
    await album.save();
    return NextResponse.json({ album });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
