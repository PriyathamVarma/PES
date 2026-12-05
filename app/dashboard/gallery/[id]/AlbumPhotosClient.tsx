"use client";

import { useState } from "react";
import { X, Loader2 } from "lucide-react";
import ImageUpload from "@/shared/components/dashboard/ImageUpload";
import { can, type UserRole } from "@/lib/rbac";
import toast from "react-hot-toast";

interface Photo { _id: string; url: string; caption?: string; order: number; }
interface Album { _id: string; name: string; slug: string; published: boolean; photos: Photo[]; }

interface Props { album: Album; role: UserRole; }

export default function AlbumPhotosClient({ album: initial, role }: Props) {
  const [photos, setPhotos] = useState(initial.photos);
  const [adding, setAdding] = useState(false);
  const [newCaption, setNewCaption] = useState("");
  const [pendingUrl, setPendingUrl] = useState("");
  const [bulkUploading, setBulkUploading] = useState(false);
  const [savingCaption, setSavingCaption] = useState<string | null>(null);

  async function addPhoto(url: string) {
    setPendingUrl(url);
  }

  async function savePhoto() {
    if (!pendingUrl) return;
    setAdding(true);
    try {
      const res = await fetch(`/api/v1/gallery/${initial._id}/photos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: pendingUrl, caption: newCaption }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setPhotos(data.album.photos.map((p: Photo & { _id: object }) => ({ ...p, _id: String(p._id) })));
      setPendingUrl("");
      setNewCaption("");
      toast.success("Photo added");
    } catch { toast.error("Failed to add photo"); }
    finally { setAdding(false); }
  }

  async function uploadAlbumPhotos(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (!files.length) return;
    setBulkUploading(true);
    try {
      for (const file of files) {
        const form = new FormData();
        form.append("file", file);
        form.append("folder", "gallery");
        const upload = await fetch("/api/v1/upload", { method: "POST", body: form });
        const uploaded = await upload.json();
        if (!upload.ok) throw new Error(uploaded.error || "Image upload failed");
        const response = await fetch(`/api/v1/gallery/${initial._id}/photos`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: uploaded.url }),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Photo could not be added");
        setPhotos(data.album.photos.map((p: Photo & { _id: object }) => ({ ...p, _id: String(p._id) })));
      }
      toast.success(`${files.length} photo${files.length === 1 ? "" : "s"} added to album`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Bulk upload failed");
    } finally {
      setBulkUploading(false);
    }
  }

  async function removePhoto(photoId: string) {
    try {
      const res = await fetch(`/api/v1/gallery/${initial._id}/photos`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ photoId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setPhotos(data.album.photos.map((p: Photo & { _id: object }) => ({ ...p, _id: String(p._id) })));
      toast.success("Photo removed");
    } catch { toast.error("Failed to remove photo"); }
  }

  async function saveCaption(photoId: string, caption: string) {
    setSavingCaption(photoId);
    try {
      const res = await fetch(`/api/v1/gallery/${initial._id}/photos`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ photoId, caption }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setPhotos(data.album.photos.map((p: Photo & { _id: object }) => ({ ...p, _id: String(p._id) })));
      toast.success("Photo text saved");
    } catch { toast.error("Failed to save photo text"); }
    finally { setSavingCaption(null); }
  }

  const canEdit = can(role, "gallery.edit");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-stone-500">{photos.length} photo{photos.length !== 1 ? "s" : ""} in this album</p>
        {initial.published && (
          <a href={`/gallery/${initial.slug}`} target="_blank" rel="noreferrer" className="text-sm font-semibold text-emerald-700 hover:underline">
            View on site →
          </a>
        )}
      </div>

      {/* Photo grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {photos.map((photo) => (
          <div key={photo._id} className="group relative overflow-hidden rounded-xl border border-stone-200 bg-white">
            <div className="relative bg-stone-100">
              <img src={photo.url} alt={photo.caption || ""} className="h-36 w-full object-cover" />
            </div>
            {canEdit && <div className="space-y-2 p-2">
              <input
                value={photo.caption ?? ""}
                onChange={(event) => setPhotos((current) => current.map((item) => item._id === photo._id ? { ...item, caption: event.target.value } : item))}
                placeholder="Add text for this photo"
                className="w-full rounded-lg border border-stone-200 px-2 py-1.5 text-xs text-stone-700 outline-none focus:border-emerald-500"
              />
              <button onClick={() => saveCaption(photo._id, photo.caption ?? "")} disabled={savingCaption === photo._id} className="w-full rounded-lg bg-stone-100 px-2 py-1.5 text-xs font-semibold text-stone-700 hover:bg-emerald-50 hover:text-emerald-700 disabled:opacity-50">
                {savingCaption === photo._id ? "Saving…" : "Save text"}
              </button>
            </div>}
            {!canEdit && photo.caption && <div className="px-2 py-1 text-xs text-stone-500">{photo.caption}</div>}
            {canEdit && (
              <button
                onClick={() => removePhoto(photo._id)}
                className="absolute right-1.5 top-1.5 hidden h-7 w-7 place-items-center rounded-full bg-black/60 text-white group-hover:grid hover:bg-black/80"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Add photo */}
      {canEdit && (
        <div className="rounded-2xl border border-stone-100 bg-white p-6 shadow-sm space-y-4">
          <div>
            <h3 className="font-bold text-stone-800">Add photos to this album</h3>
            <p className="mt-1 text-xs text-stone-500">Select multiple images to upload the complete album to Supabase Storage.</p>
          </div>
          <label className="flex cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-emerald-200 bg-emerald-50/50 px-4 py-5 text-sm font-semibold text-emerald-700 hover:bg-emerald-50">
            {bulkUploading ? "Uploading photos…" : "Choose multiple photos"}
            <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple disabled={bulkUploading} onChange={uploadAlbumPhotos} className="hidden" />
          </label>
          <div className="border-t border-stone-100 pt-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-stone-400">Or add one photo with a caption</p>
          {pendingUrl ? (
            <div className="space-y-3">
              <img src={pendingUrl} alt="" className="h-40 w-full rounded-xl object-cover" />
              <div>
                <label className="label">Caption (optional)</label>
                <input value={newCaption} onChange={(e) => setNewCaption(e.target.value)} className="field" placeholder="Describe this photo…" />
              </div>
              <div className="flex gap-3">
                <button onClick={savePhoto} disabled={adding} className="flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-60">
                  {adding && <Loader2 className="h-4 w-4 animate-spin" />}
                  {adding ? "Adding…" : "Add Photo"}
                </button>
                <button onClick={() => setPendingUrl("")} className="rounded-xl border border-stone-200 px-5 py-2.5 text-sm font-semibold text-stone-700 hover:bg-stone-50">
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <ImageUpload onChange={addPhoto} label="Select photo to upload" folder="gallery" />
          )}
          </div>
        </div>
      )}
    </div>
  );
}
