"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Image from "next/image";
import { type StoryType } from "./page";

const schema = z.object({
  volunteerName: z.string().min(1, "Name is required"),
  role:          z.string().optional(),
  youtubeUrl:    z.string().min(1, "YouTube URL is required"),
  description:   z.string().optional(),
  displayOrder:  z.number().min(0),
  isActive:      z.boolean(),
});

type FormValues = z.infer<typeof schema>;

interface Props {
  story?: StoryType;
  onSuccess: () => void;
}

function extractYouTubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([^&\n?#\s]+)/
  );
  return match ? match[1] : null;
}

export default function StoryForm({ story, onSuccess }: Props) {
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");
  const [previewId, setPreviewId] = useState(story?.videoId ?? "");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      volunteerName: story?.volunteerName ?? "",
      role:          story?.role ?? "",
      youtubeUrl:    story?.youtubeUrl ?? "",
      description:   story?.description ?? "",
      displayOrder:  story?.displayOrder ?? 0,
      isActive:      story?.isActive ?? true,
    },
  });

  const youtubeUrl = watch("youtubeUrl");
  useEffect(() => {
    const id = extractYouTubeId(youtubeUrl ?? "");
    setPreviewId(id ?? "");
  }, [youtubeUrl]);

  async function onSubmit(values: FormValues) {
    setLoading(true);
    setError("");
    try {
      const url    = story ? `/api/v1/volunteer-stories/${story._id}` : "/api/v1/volunteer-stories";
      const method = story ? "PUT" : "POST";
      const res    = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to save");
      onSuccess();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* YouTube URL + preview */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          YouTube URL <span className="text-red-500">*</span>
        </label>
        <input
          {...register("youtubeUrl")}
          placeholder="https://www.youtube.com/watch?v=..."
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        {errors.youtubeUrl && <p className="mt-1 text-xs text-red-500">{errors.youtubeUrl.message}</p>}
        {previewId && (
          <div className="mt-2 relative w-full aspect-video rounded-lg overflow-hidden bg-black">
            <Image
              src={`https://i.ytimg.com/vi/${previewId}/hqdefault.jpg`}
              alt="Video thumbnail"
              fill
              className="object-cover opacity-80"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">PREVIEW</span>
            </div>
          </div>
        )}
      </div>

      {/* Name + Role */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Volunteer Name <span className="text-red-500">*</span>
          </label>
          <input
            {...register("volunteerName")}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          {errors.volunteerName && <p className="mt-1 text-xs text-red-500">{errors.volunteerName.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Role / Title</label>
          <input
            {...register("role")}
            placeholder="e.g. Environmental Lead"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          {...register("description")}
          rows={3}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
        />
      </div>

      {/* Display Order + Active */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Display Order</label>
          <input
            type="number"
            {...register("displayOrder", { valueAsNumber: true })}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div className="flex items-end pb-1">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" {...register("isActive")} className="h-4 w-4 rounded accent-emerald-600" />
            <span className="text-sm font-medium text-gray-700">Active / Visible</span>
          </label>
        </div>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
        >
          {loading ? "Saving…" : story ? "Save Changes" : "Add Story"}
        </button>
      </div>
    </form>
  );
}
