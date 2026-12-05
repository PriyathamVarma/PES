import { NextResponse } from "next/server";
import { requireApiAuth } from "@/lib/apiAuth";
import { connectDB } from "@/lib/mongodb";
import GalleryAlbumModel from "@/lib/models/GalleryAlbum";

export async function POST(req: Request) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const source = await req.json();
    if (!source.slug || !source.name || !Array.isArray(source.photos)) {
      return NextResponse.json({ error: "Invalid local album" }, { status: 400 });
    }
    await connectDB();
    const existing = await GalleryAlbumModel.findOne({ slug: source.slug });
    if (existing) return NextResponse.json({ album: existing });
    const album = await GalleryAlbumModel.create({
      name: source.name,
      slug: source.slug,
      category: source.category,
      focus: source.focus,
      description: source.description,
      coverImage: source.coverImage,
      published: true,
      photos: source.photos.map((photo: { url: string; caption?: string; order?: number }, index: number) => ({
        url: photo.url,
        caption: photo.caption,
        order: photo.order ?? index,
      })),
    });
    return NextResponse.json({ album }, { status: 201 });
  } catch (error) {
    console.error("POST /api/v1/gallery/import-local:", error);
    return NextResponse.json({ error: "Unable to import album" }, { status: 500 });
  }
}
