"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import ImageUpload from "@/shared/components/dashboard/ImageUpload";
import RichTextEditor from "@/shared/components/dashboard/RichTextEditor";
import { BLOG_CATEGORIES } from "@/lib/blogCategories";

const schema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required").regex(/^[a-z0-9-]+$/, "Slug: only lowercase letters, numbers, hyphens"),
  excerpt: z.string().max(300, "Keep it under 300 characters").optional(),
  category: z.string().optional(),
  tags: z.string().optional(),
  status: z.enum(["DRAFT", "PUBLISHED"]),
  featured: z.boolean(),
  seoTitle: z.string().optional(),
  seoDesc: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface Props {
  blog?: {
    _id: string; title: string; slug: string; excerpt?: string; category?: string; tags: string[];
    status: string; featured: boolean; coverImage?: string; content: string;
    seoTitle?: string; seoDesc?: string;
  };
}

export default function BlogForm({ blog }: Props) {
  const router = useRouter();
  const [coverImage, setCoverImage] = useState(blog?.coverImage || "");
  const [content, setContent] = useState(blog?.content || "");
  const [showSlug, setShowSlug] = useState(false);

  const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: blog?.title || "",
      slug: blog?.slug || "",
      excerpt: blog?.excerpt || "",
      category: blog?.category || "",
      tags: blog?.tags?.join(", ") || "",
      status: (blog?.status as "DRAFT" | "PUBLISHED") || "DRAFT",
      featured: blog?.featured || false,
      seoTitle: blog?.seoTitle || "",
      seoDesc: blog?.seoDesc || "",
    },
  });

  const title = watch("title");
  const slug = watch("slug");

  function generateSlug(value: string) {
    return value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-").slice(0, 60);
  }

  // Auto-generate slug from title while creating (not editing)
  useEffect(() => {
    if (!blog) {
      setValue("slug", generateSlug(title));
    }
  }, [title, blog, setValue]);

  async function onSubmit(data: FormData) {
    const tags = data.tags ? data.tags.split(",").map((t) => t.trim()).filter(Boolean) : [];
    const payload = {
      title: data.title, slug: data.slug, excerpt: data.excerpt || "",
      category: data.category, status: data.status, featured: data.featured,
      seoTitle: data.seoTitle, seoDesc: data.seoDesc,
      tags, coverImage, content,
    };
    const url = blog ? `/api/v1/blogs/${blog._id}` : "/api/v1/blogs";
    const method = blog ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) { toast.error(json.error || "Failed to save blog"); return; }
    toast.success(blog ? "Blog updated" : "Blog created");
    router.push("/dashboard/blogs");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-3xl space-y-8">
      <div className="rounded-2xl border border-stone-100 bg-white p-6 shadow-sm space-y-5">
        <h2 className="text-base font-bold text-stone-800">Blog Details</h2>
        <div>
          <label className="label">Title</label>
          <input {...register("title")} className="field" placeholder="Blog post title" />
          {errors.title && <p className="err">{errors.title.message}</p>}
        </div>
        <div>
          <div className="flex items-center gap-2 text-xs text-stone-400">
            <span>URL: /blogs/<span className="font-mono text-stone-600">{slug || "…"}</span></span>
            <button type="button" onClick={() => setShowSlug((v) => !v)} className="text-emerald-600 hover:underline">
              {showSlug ? "hide" : "edit URL"}
            </button>
          </div>
          {showSlug && (
            <div className="mt-2">
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-stone-400">/blogs/</span>
                <input {...register("slug")} className="field pl-16" placeholder="blog-post-slug" />
              </div>
              {errors.slug && <p className="err">{errors.slug.message}</p>}
              <p className="mt-1 text-xs text-stone-400">Lowercase letters, numbers, and hyphens only.</p>
            </div>
          )}
        </div>
        <div>
          <label className="label">Excerpt <span className="font-normal text-stone-400">(short description shown on cards)</span></label>
          <textarea
            {...register("excerpt")}
            rows={2}
            className="field resize-none"
            placeholder="A brief summary of this post (optional, max 300 chars)"
          />
          {errors.excerpt && <p className="err">{errors.excerpt.message}</p>}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Category</label>
            <select {...register("category")} className="field">
              <option value="">Select category</option>
              {BLOG_CATEGORIES.map((c) => <option key={c.slug} value={c.label}>{c.label}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Tags <span className="font-normal text-stone-400">(comma separated)</span></label>
            <input {...register("tags")} className="field" placeholder="education, health, community" />
          </div>
          <div>
            <label className="label">Status</label>
            <select {...register("status")} className="field">
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
            </select>
          </div>
          <div className="flex items-center gap-3 pt-6">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" {...register("featured")} className="sr-only peer" id="featured" />
              <div className="relative h-6 w-11 rounded-full bg-stone-200 peer-checked:bg-amber-500 transition after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-5" />
              <span className="text-sm font-semibold text-stone-700">Featured on Homepage</span>
            </label>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-stone-100 bg-white p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-stone-800">Cover Image</h2>
        <ImageUpload value={coverImage} onChange={setCoverImage} label="Cover Image" folder="blogs" />
      </div>

      <div className="rounded-2xl border border-stone-100 bg-white p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-stone-800">Content</h2>
        <RichTextEditor value={content} onChange={setContent} placeholder="Start writing your blog post…" />
      </div>

      <div className="rounded-2xl border border-stone-100 bg-white p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-stone-800">SEO Metadata</h2>
        <div>
          <label className="label">SEO Title</label>
          <input {...register("seoTitle")} className="field" placeholder="Optional" />
        </div>
        <div>
          <label className="label">SEO Description</label>
          <textarea {...register("seoDesc")} rows={2} className="field resize-none" placeholder="Brief description for search results" />
        </div>
      </div>

      <div className="flex gap-3">
        <button type="submit" disabled={isSubmitting} className="flex items-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-60">
          {isSubmitting && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />}
          {isSubmitting ? "Saving…" : blog ? "Update Blog" : "Create Blog"}
        </button>
        <a href="/dashboard/blogs" className="rounded-xl border border-stone-200 bg-white px-6 py-3 text-sm font-semibold text-stone-700 hover:bg-stone-50">Cancel</a>
      </div>
    </form>
  );
}
