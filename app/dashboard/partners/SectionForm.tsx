"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import type { SectionType } from "./page";

const schema = z.object({
  title:        z.string().min(1, "Title is required"),
  description:  z.string().optional(),
  slug:         z.string().min(1, "Slug is required").regex(/^[a-z0-9-]+$/, "Only lowercase letters, numbers, and hyphens"),
  displayOrder: z.number(),
  isActive:     z.boolean(),
});

type FormData = z.infer<typeof schema>;

interface Props {
  section?: SectionType;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function SectionForm({ section, onSuccess, onCancel }: Props) {
  const isEdit = !!section;
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      title:        section?.title ?? "",
      description:  section?.description ?? "",
      slug:         section?.slug ?? "",
      displayOrder: section?.displayOrder ?? 0,
      isActive:     section?.isActive ?? true,
    },
  });

  const titleValue = watch("title");

  useEffect(() => {
    if (!isEdit && titleValue) {
      setValue(
        "slug",
        titleValue.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
      );
    }
  }, [titleValue, isEdit, setValue]);

  async function onSubmit(data: FormData) {
    setSaving(true);
    setError("");
    try {
      const url = isEdit
        ? `/api/v1/partner-sections/${section!._id}`
        : "/api/v1/partner-sections";
      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to save");
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="mb-1.5 block text-sm font-semibold text-stone-700">Section Title *</label>
        <input {...register("title")} className="input w-full" placeholder="e.g. Strategic Partners" />
        {errors.title && <p className="mt-1 text-xs text-red-600">{errors.title.message}</p>}
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-stone-700">Description</label>
        <textarea {...register("description")} rows={2} className="input w-full resize-none" placeholder="Brief description of this partner group" />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-stone-700">Slug *</label>
        <input {...register("slug")} className="input w-full font-mono text-sm" placeholder="strategic-partners" />
        {errors.slug && <p className="mt-1 text-xs text-red-600">{errors.slug.message}</p>}
      </div>

      <div className="flex gap-4">
        <div className="flex-1">
          <label className="mb-1.5 block text-sm font-semibold text-stone-700">Display Order</label>
          <input {...register("displayOrder", { valueAsNumber: true })} type="number" className="input w-full" />
        </div>
        <div className="flex items-end gap-2 pb-2">
          <input {...register("isActive")} type="checkbox" id="sectionActive" className="h-4 w-4 rounded accent-emerald-600" />
          <label htmlFor="sectionActive" className="text-sm font-semibold text-stone-700">Active</label>
        </div>
      </div>

      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      <div className="flex justify-end gap-3 pt-1">
        <button type="button" onClick={onCancel} className="btn btn-ghost">Cancel</button>
        <button type="submit" disabled={saving} className="btn btn-primary">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : isEdit ? "Save Changes" : "Create Section"}
        </button>
      </div>
    </form>
  );
}
