"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Image } from "lucide-react";
import EmptyState from "@/shared/components/dashboard/EmptyState";
import { can, type UserRole } from "@/lib/rbac";
import toast from "react-hot-toast";

interface Album {
  _id: string; name: string; slug: string; description?: string; category?: string;
  focus?: string; source?: "managed" | "local";
  coverImage?: string; published?: boolean; photos: { _id: string; url: string }[];
  createdAt?: string;
}

interface Props { albums: Album[]; role: UserRole; }

export default function GalleryClient({ albums: initial, role }: Props) {
  const [albums, setAlbums] = useState(initial);
  const [importing, setImporting] = useState<string | null>(null);
  const router = useRouter();

  async function importLocalAlbum(album: Album) {
    setImporting(album.slug);
    try {
      const response = await fetch("/api/v1/gallery/import-local", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(album),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to import album");
      router.push(`/dashboard/gallery/${String(data.album._id)}/edit`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to import album");
    } finally {
      setImporting(null);
    }
  }


  return (
    <>
      {albums.length === 0 ? (
        <EmptyState title="No albums yet" description="Create your first photo album." action={can(role, "gallery.create") ? <Link href="/dashboard/gallery/new" className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-800">Create Album</Link> : undefined} />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {albums.map((a) => (
            <div key={a._id} className="rounded-2xl border border-stone-100 bg-white overflow-hidden shadow-sm hover:shadow-md transition">
              <div className="relative h-44 bg-stone-100">
                {a.coverImage ? (
                  <img src={a.coverImage} alt={a.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-stone-300">
                    <Image className="h-12 w-12" />
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-stone-900">{a.name}</h3>
                {a.category && <p className="text-xs text-stone-400 mt-0.5">{a.category}</p>}
                <p className="text-xs text-stone-500 mt-1">{a.photos.length} photo{a.photos.length !== 1 ? "s" : ""}</p>
                <div className="mt-3 flex items-center gap-2">
                  {a.source === "managed" ? <Link href={`/dashboard/gallery/${a._id}/edit`} className="flex-1 rounded-xl border border-stone-200 py-2 text-center text-xs font-semibold text-stone-600 hover:bg-stone-50">
                    Edit Album
                  </Link> : <button onClick={() => importLocalAlbum(a)} disabled={importing === a.slug} className="flex-1 rounded-xl border border-stone-200 py-2 text-center text-xs font-semibold text-stone-600 hover:bg-stone-50 disabled:opacity-60">
                    {importing === a.slug ? "Opening…" : "Edit Album"}
                  </button>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
