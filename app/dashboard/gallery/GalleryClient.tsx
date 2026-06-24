"use client";

import { useState } from "react";
import Link from "next/link";
import { Edit2, Eye, Globe, Image, Trash2 } from "lucide-react";
import ConfirmDialog from "@/shared/components/dashboard/ConfirmDialog";
import EmptyState from "@/shared/components/dashboard/EmptyState";
import { can, type UserRole } from "@/lib/rbac";
import toast from "react-hot-toast";

interface Album {
  _id: string; name: string; slug: string; description?: string; category?: string;
  coverImage?: string; published: boolean; photos: { _id: string; url: string }[];
  createdAt: string;
}

interface Props { albums: Album[]; role: UserRole; }

export default function GalleryClient({ albums: initial, role }: Props) {
  const [albums, setAlbums] = useState(initial);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!deleteId) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/v1/gallery/${deleteId}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setAlbums((prev) => prev.filter((a) => a._id !== deleteId));
      toast.success("Album deleted");
    } catch { toast.error("Failed to delete"); }
    finally { setDeleting(false); setDeleteId(null); }
  }

  async function togglePublish(id: string, published: boolean) {
    try {
      const res = await fetch(`/api/v1/gallery/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: !published }),
      });
      if (!res.ok) throw new Error();
      setAlbums((prev) => prev.map((a) => a._id === id ? { ...a, published: !published } : a));
      toast.success(!published ? "Album published" : "Album unpublished");
    } catch { toast.error("Failed to update"); }
  }

  return (
    <>
      <ConfirmDialog isOpen={!!deleteId} title="Delete Album" message="This will permanently delete the album and all its photos." onConfirm={handleDelete} onCancel={() => setDeleteId(null)} loading={deleting} />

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
                <div className="absolute top-2 right-2 flex gap-1.5">
                  {a.published && <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">Live</span>}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-stone-900">{a.name}</h3>
                {a.category && <p className="text-xs text-stone-400 mt-0.5">{a.category}</p>}
                <p className="text-xs text-stone-500 mt-1">{a.photos.length} photo{a.photos.length !== 1 ? "s" : ""}</p>
                <div className="mt-3 flex items-center gap-2">
                  <Link href={`/dashboard/gallery/${a._id}`} className="flex-1 rounded-xl border border-stone-200 py-2 text-center text-xs font-semibold text-stone-600 hover:bg-stone-50">
                    Manage Photos
                  </Link>
                  {can(role, "gallery.publish") && (
                    <button onClick={() => togglePublish(a._id, a.published)} className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${a.published ? "bg-stone-100 text-stone-600 hover:bg-stone-200" : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"}`}>
                      {a.published ? "Unpublish" : "Publish"}
                    </button>
                  )}
                  {can(role, "gallery.delete") && (
                    <button onClick={() => setDeleteId(a._id)} className="grid h-8 w-8 place-items-center rounded-lg text-stone-400 hover:bg-red-50 hover:text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
