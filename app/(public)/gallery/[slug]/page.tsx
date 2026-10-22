import { websiteAlbums } from "@/shared/websitePictures";
import { connectDB } from "@/lib/mongodb";
import GalleryAlbumModel from "@/lib/models/GalleryAlbum";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const localAlbum = websiteAlbums.find(album => album.slug === slug);
  const album = localAlbum || await (async () => {
    await connectDB();
    return GalleryAlbumModel.findOne({ slug, published: true }).lean();
  })();
  if (!album) return { title: "Album Not Found" };
  return { title: album.name, description: album.description };
}

export default async function GalleryAlbumPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const localAlbum = websiteAlbums.find(album => album.slug === slug);
  const album = localAlbum || await (async () => {
    await connectDB();
    return GalleryAlbumModel.findOne({ slug, published: true }).lean();
  })();
  if (!album) notFound();

  const sortedPhotos = [...album.photos].sort((a, b) => a.order - b.order);

  return (
    <>
      <section className="relative overflow-hidden bg-stone-950 h-64 flex items-end">
        {(album.coverImage || sortedPhotos[0]) && (
          <img
            src={album.coverImage || sortedPhotos[0].url}
            alt={album.name}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative px-5 py-10 sm:px-8 max-w-6xl mx-auto w-full">
          {album.category && <span className="mb-2 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white/90 backdrop-blur-sm">{album.category}</span>}
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl">{album.name}</h1>
          {album.description && <p className="mt-2 text-white/75">{album.description}</p>}
          <p className="mt-2 text-sm text-white/60">{sortedPhotos.length} photo{sortedPhotos.length !== 1 ? "s" : ""}</p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="mx-auto max-w-6xl">
          {sortedPhotos.length === 0 ? (
            <p className="text-center text-stone-400 py-12">No photos in this album yet.</p>
          ) : (
            <div className="columns-1 gap-4 sm:columns-2 md:columns-3">
              {sortedPhotos.map((photo) => (
                <div key={String(photo._id)} className="mb-4 break-inside-avoid overflow-hidden rounded-2xl">
                  <img src={photo.url} alt={photo.caption || album.name} loading="lazy" className="w-full object-cover" />
                  {photo.caption && (
                    <p className="px-3 py-2 text-xs text-stone-500 bg-stone-50 rounded-b-2xl">{photo.caption}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
