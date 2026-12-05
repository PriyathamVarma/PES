"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import ImageUpload from "@/shared/components/dashboard/ImageUpload";
import { useState } from "react";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/),
  description: z.string().optional(),
  category: z.string().optional(),
  focus: z.string().optional(),
  published: z.boolean(),
});

type FormData = z.infer<typeof schema>;

const GALLERY_CATEGORIES = ["Events", "Projects", "Team", "Communities", "Nature", "Other"];

interface Props { album?: { _id: string; name: string; slug: string; description?: string; category?: string; focus?: string; coverImage?: string; published: boolean } }

export default function AlbumForm({ album }: Props) {
  const router = useRouter();
  const [coverImage, setCoverImage] = useState(album?.coverImage || "");

  const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: album?.name || "", slug: album?.slug || "", description: album?.description || "", category: album?.category || "", focus: album?.focus || "", published: album?.published || false },
  });

  const name = watch("name");

  function generateSlug(value: string) {
    return value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-").slice(0, 60);
  }

  async function onSubmit(data: FormData) {
    const payload = { ...data, coverImage };
    const url = album ? `/api/v1/gallery/${album._id}` : "/api/v1/gallery";
    const method = album ? "PUT" : "POST";
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const json = await res.json();
    if (!res.ok) { toast.error(json.error || "Failed to save album"); return; }
    toast.success(album ? "Album updated" : "Album created");
    router.push("/dashboard/gallery");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-xl space-y-6">
      <div className="rounded-2xl border border-stone-100 bg-white p-6 shadow-sm space-y-5">
        <h2 className="text-base font-bold text-stone-800">Album Details</h2>
        <div>
          <label className="label">Album Name</label>
          <input {...register("name")} className="field" placeholder="Environment Drive 2026" onBlur={() => { if (!album) setValue("slug", generateSlug(name)); }} />
          {errors.name && <p className="err">{errors.name.message}</p>}
        </div>
        <div>
          <label className="label">Slug</label>
          <div className="relative">
            <span className="pointer-events-none absolute left-3.5 top-1/2 z-10 -translate-y-1/2 bg-white pr-2 text-sm text-stone-400">/gallery/</span>
            <input {...register("slug")} className="field" style={{ paddingLeft: "9rem" }} placeholder="environment-drive-2026" />
          </div>
          {errors.slug && <p className="err">{errors.slug.message}</p>}
        </div>
        <div>
          <label className="label">Description</label>
          <textarea {...register("description")} rows={3} className="field resize-none" placeholder="Brief description of this album" />
        </div>
        <div>
          <label className="label">Category</label>
          <select {...register("category")} className="field">
            <option value="">Select category</option>
            {GALLERY_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Show on focus area</label>
          <select {...register("focus")} className="field">
            <option value="">Not linked to a focus area</option>
            <option value="womens-empowerment">Women Empowerment</option>
            <option value="education">Education &amp; Livelihoods</option>
            <option value="health">Health &amp; Equality</option>
            <option value="climate-change">Climate Change</option>
            <option value="sustainable-development">Sustainable Development</option>
          </select>
          <p className="mt-1 text-xs text-stone-400">Published albums linked here appear in that focus page&apos;s programme gallery.</p>
        </div>
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" {...register("published")} className="sr-only peer" />
          <div className="relative h-6 w-11 rounded-full bg-stone-200 peer-checked:bg-emerald-600 transition after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-5" />
          <span className="text-sm font-semibold text-stone-700">Publish to website</span>
        </label>
        <ImageUpload value={coverImage} onChange={setCoverImage} label="Cover Image" folder="gallery" />
      </div>
      <div className="flex gap-3">
        <button type="submit" disabled={isSubmitting} className="flex items-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-60">
          {isSubmitting && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />}
          {isSubmitting ? "Saving…" : album ? "Update Album" : "Create Album"}
        </button>
        <a href="/dashboard/gallery" className="rounded-xl border border-stone-200 bg-white px-6 py-3 text-sm font-semibold text-stone-700 hover:bg-stone-50">Cancel</a>
      </div>
    </form>
  );
}
