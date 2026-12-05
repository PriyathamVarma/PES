export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import GalleryAlbumModel from "@/lib/models/GalleryAlbum";
import { requireApiAuth } from "@/lib/apiAuth";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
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
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const { id } = await params;
    const body = await req.json();
    await connectDB();
    const album = await GalleryAlbumModel.findByIdAndUpdate(id, body, { new: true });
    if (!album) return NextResponse.json({ error: "Not found" }, { status: 404 });
    revalidatePath("/focus/womens-empowerment");
    revalidatePath("/focus/education");
    revalidatePath("/focus/health");
    revalidatePath("/focus/climate-change");
    revalidatePath("/focus/sustainable-development");
    revalidatePath(`/gallery/${album.slug}`);
    return NextResponse.json({ album });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const { id } = await params;
    await connectDB();
    await GalleryAlbumModel.findByIdAndDelete(id);
    return NextResponse.json({ message: "Deleted" });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
