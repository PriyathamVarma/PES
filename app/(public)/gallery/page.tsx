import { websiteAlbums } from "@/shared/websitePictures";
import { connectDB } from "@/lib/mongodb";
import GalleryAlbumModel from "@/lib/models/GalleryAlbum";
import PageHero from "@/shared/components/PageHero";
import Link from "next/link";
import { Image } from "lucide-react";

export const revalidate = 60;

export default async function GalleryListPage() {
  await connectDB();
  const managedAlbums = await GalleryAlbumModel.find({ published: true }).sort({ createdAt: -1 }).lean();
  const albums = [...websiteAlbums, ...managedAlbums.filter(album => !websiteAlbums.some(local => local.slug === album.slug))];

  return (
    <>
      <PageHero
        title="Photo Gallery"
        description="Glimpses of our work, communities, and impact from across the regions we serve."
        image={websiteAlbums[0].coverImage}
        color="#064224"
      />
      <section className="section bg-white">
        <div className="mx-auto max-w-6xl">
          {albums.length === 0 ? (
            <div className="py-20 text-center text-stone-400">
              <p className="text-lg font-semibold">No albums published yet.</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {albums.map((album) => (
                <Link key={String(album._id)} href={`/gallery/${album.slug}`} className="group overflow-hidden rounded-2xl border border-stone-100 bg-white shadow-sm hover:shadow-lg transition">
                  <div className="relative h-52 bg-stone-100 overflow-hidden">
                    {album.coverImage ? (
                      <img src={album.coverImage} alt={album.name} className="h-full w-full object-cover transition group-hover:scale-105" />
                    ) : album.photos[0] ? (
                      <img src={album.photos[0].url} alt={album.name} className="h-full w-full object-cover transition group-hover:scale-105" />
                    ) : (
                      <div className="flex h-full items-center justify-center text-stone-300">
                        <Image className="h-12 w-12" />
                      </div>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-4 py-3">
                      <span className="text-xs font-semibold text-white/80">{album.photos.length} photo{album.photos.length !== 1 ? "s" : ""}</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-stone-900 group-hover:text-emerald-700 transition">{album.name}</h3>
                    {album.description && <p className="mt-1 text-sm text-stone-500 line-clamp-2">{album.description}</p>}
                    {album.category && <span className="mt-2 inline-block rounded-full bg-stone-50 px-2.5 py-0.5 text-xs font-semibold text-stone-500">{album.category}</span>}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
