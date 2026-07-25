"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import ImageUpload from "@/shared/components/dashboard/ImageUpload";
import type { PartnerType } from "./page";

const schema = z.object({
  name:         z.string().min(1, "Name is required"),
  logoUrl:      z.string().min(1, "Logo is required"),
  websiteUrl:   z.string().url("Must be a valid URL").optional().or(z.literal("")),
  description:  z.string().optional(),
  location:     z.string().optional(),
  displayOrder: z.number(),
  isActive:     z.boolean(),
});

type FormData = z.infer<typeof schema>;

interface Props {
  sectionId: string;
  partner?: PartnerType;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function PartnerForm({ sectionId, partner, onSuccess, onCancel }: Props) {
  const isEdit = !!partner;
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name:         partner?.name ?? "",
      logoUrl:      partner?.logoUrl ?? "",
      websiteUrl:   partner?.websiteUrl ?? "",
      description:  partner?.description ?? "",
      location:     partner?.location ?? "",
      displayOrder: partner?.displayOrder ?? 0,
      isActive:     partner?.isActive ?? true,
    },
  });

  async function onSubmit(data: FormData) {
    setSaving(true);
    setError("");
    try {
      const url = isEdit
        ? `/api/v1/partners/${partner!._id}`
        : "/api/v1/partners";
      const payload = isEdit ? data : { ...data, sectionId };
      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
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
      <Controller
        control={control}
        name="logoUrl"
        render={({ field }) => (
          <ImageUpload
            label="Partner Logo *"
            value={field.value}
            onChange={field.onChange}
            folder="partners"
            contain
          />
        )}
      />
      {errors.logoUrl && <p className="-mt-3 text-xs text-red-600">{errors.logoUrl.message}</p>}

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-stone-700">Partner Name *</label>
        <input {...register("name")} className="input w-full" placeholder="e.g. United Nations" />
        {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-stone-700">Website URL</label>
        <input {...register("websiteUrl")} className="input w-full" placeholder="https://example.org" />
        {errors.websiteUrl && <p className="mt-1 text-xs text-red-600">{errors.websiteUrl.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-stone-700">Location</label>
          <input {...register("location")} className="input w-full" placeholder="New Delhi, India" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-stone-700">Display Order</label>
          <input {...register("displayOrder", { valueAsNumber: true })} type="number" className="input w-full" />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-stone-700">Description</label>
        <textarea {...register("description")} rows={2} className="input w-full resize-none" placeholder="Brief description of the partnership" />
      </div>

      <div className="flex items-center gap-2">
        <input {...register("isActive")} type="checkbox" id="partnerActive" className="h-4 w-4 rounded accent-emerald-600" />
        <label htmlFor="partnerActive" className="text-sm font-semibold text-stone-700">Active (visible on public site)</label>
      </div>

      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      <div className="flex justify-end gap-3 pt-1">
        <button type="button" onClick={onCancel} className="btn btn-ghost">Cancel</button>
        <button type="submit" disabled={saving} className="btn btn-primary">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : isEdit ? "Save Changes" : "Add Partner"}
        </button>
      </div>
    </form>
  );
}
