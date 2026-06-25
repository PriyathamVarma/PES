"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import RichTextEditor from "@/shared/components/dashboard/RichTextEditor";

const schema = z.object({
  title:         z.string().min(1, "Title is required"),
  link:          z.string().optional(),
  orderStr:      z.string().optional(),
  showInMarquee: z.boolean(),
  isActive:      z.boolean(),
});

type FormData = z.infer<typeof schema>;

interface Props {
  announcement?: {
    _id: string; title: string; content: string; link?: string;
    order: number; showInMarquee: boolean; isActive: boolean;
  };
}

export default function AnnouncementForm({ announcement }: Props) {
  const router = useRouter();
  const [content, setContent] = useState(announcement?.content || "");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      title:         announcement?.title                  ?? "",
      link:          announcement?.link                   ?? "",
      orderStr:      String(announcement?.order           ?? 0),
      showInMarquee: announcement?.showInMarquee          ?? true,
      isActive:      announcement?.isActive               ?? true,
    },
  });

  async function onSubmit(data: FormData) {
    const { orderStr, ...rest } = data;
    const payload = { ...rest, content, link: data.link || undefined, order: parseInt(orderStr || "0", 10) || 0 };
    const url      = announcement ? `/api/v1/announcements/${announcement._id}` : "/api/v1/announcements";
    const method   = announcement ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      toast.error("Failed to save. Please try again.");
      return;
    }

    toast.success(announcement ? "Notification updated" : "Notification created");
    router.push("/dashboard/announcements");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">
      {/* Title */}
      <div>
        <label className="label">Title *</label>
        <input {...register("title")} className="field" placeholder="Notification title / heading" />
        {errors.title && <p className="err">{errors.title.message}</p>}
        <p className="mt-1 text-xs text-stone-400">
          This heading also appears in the homepage marquee when enabled below.
        </p>
      </div>

      {/* Content (rich text) */}
      <div>
        <label className="label">Content</label>
        <RichTextEditor value={content} onChange={setContent} placeholder="Full notification details…" />
      </div>

      {/* Link */}
      <div>
        <label className="label">External Link <span className="font-normal text-stone-400">(optional)</span></label>
        <input {...register("link")} className="field" type="url" placeholder="https://…" />
        {errors.link && <p className="err">{errors.link.message}</p>}
      </div>

      {/* Display Order */}
      <div>
        <label className="label">Display Order</label>
        <input {...register("orderStr")} className="field w-32" type="number" min={0} />
        <p className="mt-1 text-xs text-stone-400">Lower numbers appear first.</p>
      </div>

      {/* Toggles */}
      <div className="rounded-2xl border border-stone-100 bg-stone-50 p-5 space-y-4">
        <label className="flex items-start gap-4 cursor-pointer">
          <input
            {...register("showInMarquee")}
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded accent-emerald-600"
          />
          <div>
            <p className="text-sm font-semibold text-stone-800">Show in Homepage Marquee</p>
            <p className="text-xs text-stone-500">
              Display this notification title in the scrolling banner on the homepage.
            </p>
          </div>
        </label>
        <label className="flex items-start gap-4 cursor-pointer">
          <input
            {...register("isActive")}
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded accent-emerald-600"
          />
          <div>
            <p className="text-sm font-semibold text-stone-800">Active</p>
            <p className="text-xs text-stone-500">
              Inactive notifications are hidden from the public site.
            </p>
          </div>
        </label>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-primary disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Saving…
            </>
          ) : announcement ? "Update Notification" : "Create Notification"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/dashboard/announcements")}
          className="btn border border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
