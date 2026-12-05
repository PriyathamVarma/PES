import { notFound } from "next/navigation";
import Link from "next/link";
import { requireAuth } from "@/lib/serverAuth";
import { connectDB } from "@/lib/mongodb";
import GalleryAlbumModel from "@/lib/models/GalleryAlbum";
import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import AlbumForm from "../../AlbumForm";
import AlbumPhotosClient from "../AlbumPhotosClient";
import { websiteAlbums } from "@/shared/websitePictures";

export default async function EditAlbumPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAuth(["SUPER_ADMIN", "ADMIN"]);
  const { id } = await params;
  await connectDB();
  const album = await GalleryAlbumModel.findById(id).lean();
  if (!album) notFound();

  return (
    <div>
      <DashboardTopBar
        title={`Edit ${album.name}`}
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Gallery", href: "/dashboard/gallery" }, { label: album.name }]}
        actions={<Link href="/dashboard/gallery" className="rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-bold text-stone-700 hover:bg-stone-50">Done</Link>}
      />
      <div className="p-5 sm:p-7">
        <div className="mx-auto max-w-xl space-y-8">
          <AlbumForm album={{
            _id: String(album._id),
            name: album.name,
            slug: album.slug,
            description: album.description ?? "",
            category: album.category ?? "",
            focus: album.focus ?? websiteAlbums.find((local) => local.slug === album.slug)?.focus ?? "",
            coverImage: album.coverImage ?? "",
            published: album.published,
          }} />
          <div className="border-t border-stone-200 pt-8">
            <h2 className="mb-4 text-lg font-bold text-stone-900">Album photos</h2>
            <AlbumPhotosClient
              album={{
                _id: String(album._id),
                name: album.name,
                slug: album.slug,
                published: album.published,
                photos: album.photos.map((photo) => ({
                  _id: String(photo._id),
                  url: photo.url,
                  caption: photo.caption,
                  order: photo.order,
                })),
              }}
              role="SUPER_ADMIN"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
