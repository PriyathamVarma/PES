"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import ImageUpload from "@/shared/components/dashboard/ImageUpload";

const schema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required").regex(/^[a-z0-9-]+$/, "Slug: only lowercase letters, numbers, hyphens"),
  shortDesc: z.string().min(1, "Short description is required"),
  fullDesc: z.string().min(1, "Full description is required"),
  location: z.string().optional(),
  category: z.string().optional(),
  status: z.enum(["DRAFT", "ACTIVE", "COMPLETED", "ARCHIVED"]),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  published:         z.boolean(),
  displayOnHomepage: z.boolean(),
  seoTitle: z.string().optional(),
  seoDesc: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface Props {
  project?: {
    _id: string;
    title: string;
    slug: string;
    shortDesc: string;
    fullDesc: string;
    location?: string;
    category?: string;
    status: string;
    startDate?: string;
    endDate?: string;
    published: boolean;
    displayOnHomepage: boolean;
    featuredImage?: string;
    galleryImages?: string[];
    seoTitle?: string;
    seoDesc?: string;
  };
}

const CATEGORIES = ["Education", "Health", "Women Empowerment", "Climate Change", "Sustainable Development", "Community Development", "Other"];

export default function ProjectForm({ project }: Props) {
  const router = useRouter();
  const [featuredImage, setFeaturedImage] = useState(project?.featuredImage || "");
  const [galleryImages, setGalleryImages] = useState<string[]>(project?.galleryImages || []);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: project?.title || "",
      slug: project?.slug || "",
      shortDesc: project?.shortDesc || "",
      fullDesc: project?.fullDesc || "",
      location: project?.location || "",
      category: project?.category || "",
      status: (project?.status as FormData["status"]) || "DRAFT",
      startDate: project?.startDate ? project.startDate.split("T")[0] : "",
      endDate: project?.endDate ? project.endDate.split("T")[0] : "",
      published:         project?.published         || false,
      displayOnHomepage: project?.displayOnHomepage || false,
      seoTitle: project?.seoTitle || "",
      seoDesc: project?.seoDesc || "",
    },
  });

  const title = watch("title");

  function generateSlug(value: string) {
    return value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-").slice(0, 60);
  }

  async function onSubmit(data: FormData) {
    const payload = { ...data, featuredImage, galleryImages };
    const url = project ? `/api/v1/projects/${project._id}` : "/api/v1/projects";
    const method = project ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const json = await res.json();
    if (!res.ok) {
      toast.error(json.error || "Failed to save project");
      return;
    }
    toast.success(project ? "Project updated" : "Project created");
    router.push("/dashboard/projects");
    router.refresh();
  }

  function removeGalleryImage(idx: number) {
    setGalleryImages((prev) => prev.filter((_, i) => i !== idx));
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-3xl space-y-8">
      {/* Basic Info */}
      <div className="rounded-2xl border border-stone-100 bg-white p-6 shadow-sm space-y-5">
        <h2 className="text-base font-bold text-stone-800">Basic Information</h2>

        <div>
          <label className="label">Project Title</label>
          <input
            {...register("title")}
            placeholder="Clean Water Initiative 2026"
            className="field"
            onBlur={() => { if (!project) setValue("slug", generateSlug(title)); }}
          />
          {errors.title && <p className="err">{errors.title.message}</p>}
        </div>

        <div>
          <label className="label">Slug (URL)</label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-stone-400">/projects/</span>
            <input {...register("slug")} className="field pl-24" placeholder="clean-water-initiative-2026" />
          </div>
          {errors.slug && <p className="err">{errors.slug.message}</p>}
        </div>

        <div>
          <label className="label">Short Description</label>
          <textarea {...register("shortDesc")} rows={2} className="field resize-none" placeholder="A brief one-line summary" />
          {errors.shortDesc && <p className="err">{errors.shortDesc.message}</p>}
        </div>

        <div>
          <label className="label">Full Description</label>
          <textarea {...register("fullDesc")} rows={6} className="field resize-y" placeholder="Detailed project description…" />
          {errors.fullDesc && <p className="err">{errors.fullDesc.message}</p>}
        </div>
      </div>

      {/* Details */}
      <div className="rounded-2xl border border-stone-100 bg-white p-6 shadow-sm space-y-5">
        <h2 className="text-base font-bold text-stone-800">Project Details</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Location</label>
            <input {...register("location")} className="field" placeholder="New Delhi, India" />
          </div>
          <div>
            <label className="label">Category</label>
            <select {...register("category")} className="field">
              <option value="">Select category</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Start Date</label>
            <input {...register("startDate")} type="date" className="field" />
          </div>
          <div>
            <label className="label">End Date</label>
            <input {...register("endDate")} type="date" className="field" />
          </div>
          <div>
            <label className="label">Status</label>
            <select {...register("status")} className="field">
              <option value="DRAFT">Draft</option>
              <option value="ACTIVE">Active</option>
              <option value="COMPLETED">Completed</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </div>
          <div className="flex flex-col gap-4 pt-4 sm:col-span-2">
            <label className="relative inline-flex cursor-pointer items-center gap-3">
              <input type="checkbox" {...register("published")} className="sr-only peer" />
              <div className="relative h-6 w-11 rounded-full bg-stone-200 peer-checked:bg-emerald-600 transition after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-5" />
              <div>
                <span className="text-sm font-semibold text-stone-700">Publish to website</span>
                <p className="text-xs text-stone-400">Makes the project visible at /projects/[slug]</p>
              </div>
            </label>
            <label className="relative inline-flex cursor-pointer items-center gap-3">
              <input type="checkbox" {...register("displayOnHomepage")} className="sr-only peer" />
              <div className="relative h-6 w-11 rounded-full bg-stone-200 peer-checked:bg-emerald-600 transition after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-5" />
              <div>
                <span className="text-sm font-semibold text-stone-700">Display on Homepage</span>
                <p className="text-xs text-stone-400">Features this project in the homepage projects section</p>
              </div>
            </label>
          </div>
        </div>
      </div>

      {/* Images */}
      <div className="rounded-2xl border border-stone-100 bg-white p-6 shadow-sm space-y-5">
        <h2 className="text-base font-bold text-stone-800">Images</h2>
        <ImageUpload value={featuredImage} onChange={setFeaturedImage} label="Featured Image" folder="projects" />

        <div>
          <p className="mb-2 text-sm font-semibold text-stone-700">Gallery Images</p>
          <div className="grid grid-cols-3 gap-3">
            {galleryImages.map((img, idx) => (
              <div key={idx} className="relative">
                <img src={img} alt="" className="h-24 w-full rounded-xl object-cover" />
                <button
                  type="button"
                  onClick={() => removeGalleryImage(idx)}
                  className="absolute right-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-full bg-black/50 text-white text-xs hover:bg-black/70"
                >
                  ×
                </button>
              </div>
            ))}
            <ImageUpload
              onChange={(url) => setGalleryImages((prev) => [...prev, url])}
              label=""
              folder="projects"
            />
          </div>
        </div>
      </div>

      {/* SEO */}
      <div className="rounded-2xl border border-stone-100 bg-white p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-stone-800">SEO Metadata</h2>
        <div>
          <label className="label">SEO Title</label>
          <input {...register("seoTitle")} className="field" placeholder="Optional custom title for search engines" />
        </div>
        <div>
          <label className="label">SEO Description</label>
          <textarea {...register("seoDesc")} rows={2} className="field resize-none" placeholder="Brief description for search results" />
        </div>
      </div>

      <div className="flex gap-3">
        <button type="submit" disabled={isSubmitting} className="flex items-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-60">
          {isSubmitting && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />}
          {isSubmitting ? "Saving…" : project ? "Update Project" : "Create Project"}
        </button>
        <a href="/dashboard/projects" className="rounded-xl border border-stone-200 bg-white px-6 py-3 text-sm font-semibold text-stone-700 hover:bg-stone-50">
          Cancel
        </a>
      </div>
    </form>
  );
}
