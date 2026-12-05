import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import GalleryAlbumModel from "@/lib/models/GalleryAlbum";
import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import AlbumPhotosClient from "./AlbumPhotosClient";
import Link from "next/link";

export default async function AlbumDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connectDB();
  const album = await GalleryAlbumModel.findById(id).lean();
  if (!album) notFound();

  const serialized = {
    ...album,
    _id: String(album._id),
    createdAt: album.createdAt.toISOString(),
    updatedAt: album.updatedAt.toISOString(),
    photos: album.photos.map((p) => ({ ...p, _id: String(p._id) })),
  };

  return (
    <div>
      <DashboardTopBar
        title={album.name}
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Gallery", href: "/dashboard/gallery" }, { label: album.name }]}
        actions={<Link href={`/dashboard/gallery/${id}/edit`} className="rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-800">Edit Album</Link>}
      />
      <div className="p-5 sm:p-7">
        <AlbumPhotosClient album={serialized} role="SUPER_ADMIN" />
      </div>
    </div>
  );
}
