import { requireAuth } from "@/lib/serverAuth";
import { connectDB } from "@/lib/mongodb";
import GalleryAlbumModel from "@/lib/models/GalleryAlbum";
import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import GalleryClient from "./GalleryClient";
import Link from "next/link";
import { Plus } from "lucide-react";
import { websiteAlbums } from "@/shared/websitePictures";

export default async function GalleryPage() {
  await requireAuth(["SUPER_ADMIN", "ADMIN"]);
  await connectDB();
  const albums = await GalleryAlbumModel.find().sort({ createdAt: -1 }).lean();
  const serialized = albums.map((a) => ({
    ...a,
    focus: a.focus ?? websiteAlbums.find((local) => local.slug === a.slug)?.focus ?? "",
    source: "managed" as const,
    _id: String(a._id),
    createdAt: a.createdAt.toISOString(),
    updatedAt: a.updatedAt.toISOString(),
    photos: a.photos.map((p) => ({ ...p, _id: String(p._id) })),
  }));
  const managedSlugs = new Set(serialized.map((album) => album.slug));
  const localAlbums = websiteAlbums
    .filter((album) => !managedSlugs.has(album.slug))
    .map((album) => ({ ...album, focus: album.focus, source: "local" as const }));

  return (
    <div>
      <DashboardTopBar
        title="Gallery"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Gallery" }]}
        actions={
          <Link href="/dashboard/gallery/new" className="flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white shadow hover:bg-emerald-800">
            <Plus className="h-4 w-4" /> New Album
          </Link>
        }
      />
      <div className="p-5 sm:p-7">
        <GalleryClient albums={[...serialized, ...localAlbums]} role="SUPER_ADMIN" />
      </div>
    </div>
  );
}
