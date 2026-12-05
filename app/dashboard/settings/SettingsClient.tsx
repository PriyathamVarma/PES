"use client";

import { useState } from "react";
import { Check, Loader2, Palette } from "lucide-react";
import toast from "react-hot-toast";
import ImageUpload from "@/shared/components/dashboard/ImageUpload";

export type FocusAreaColorSetting = { slug: string; label: string; color: string; soft: string; heroImage: string };

export default function SettingsClient({ initialFocusAreas }: { initialFocusAreas: FocusAreaColorSetting[] }) {
  const [areas, setAreas] = useState(initialFocusAreas);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  function update(slug: string, field: "color" | "soft" | "heroImage", value: string) {
    setSaved(false);
    setAreas((current) => current.map((area) => area.slug === slug ? { ...area, [field]: value } : area));
  }

  async function save() {
    setSaving(true);
    setSaved(false);
    try {
      const response = await fetch("/api/v1/site-settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ focusAreas: areas.map(({ slug, color, soft, heroImage }) => ({ slug, color, soft, heroImage })) }),
      });
      if (!response.ok) throw new Error("Unable to save settings");
      setSaved(true);
      toast.success("Focus area colors updated");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to save settings");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="rounded-2xl border border-stone-100 bg-white p-6 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><Palette className="h-5 w-5" /></div>
          <div>
            <h2 className="text-base font-bold text-stone-800">Focus area colors</h2>
            <p className="mt-1 text-sm text-stone-500">Choose the accent and light background colors used on the public focus-area cards.</p>
          </div>
        </div>

        <div className="mt-6 divide-y divide-stone-100">
          {areas.map((area) => (
            <div key={area.slug} className="grid gap-4 py-5 first:pt-0 last:pb-0 sm:grid-cols-[1fr_190px_190px] sm:items-end">
              <div>
                <p className="font-semibold text-stone-800">{area.label}</p>
                <p className="mt-1 text-xs text-stone-400">Accent: {area.color} · Background: {area.soft}</p>
              </div>
              {(["color", "soft"] as const).map((field) => (
                <label key={field} className="block text-xs font-semibold uppercase tracking-wide text-stone-500">
                  {field === "color" ? "Accent color" : "Card background"}
                  <span className="mt-2 flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 p-2">
                    <input type="color" value={area[field]} onChange={(event) => update(area.slug, field, event.target.value)} className="h-9 w-10 cursor-pointer rounded border-0 bg-transparent p-0" />
                    <input value={area[field]} onChange={(event) => update(area.slug, field, event.target.value)} pattern="^#[0-9a-fA-F]{6}$" maxLength={7} className="min-w-0 w-full bg-transparent font-mono text-sm normal-case tracking-normal text-stone-700 outline-none" aria-label={`${area.label} ${field} hex value`} />
                  </span>
                </label>
              ))}
              <div className="sm:col-span-3">
                <ImageUpload value={area.heroImage} onChange={(url) => update(area.slug, "heroImage", url)} label="Focus area hero image" folder="focus-heroes" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-7 flex items-center justify-end gap-3 border-t border-stone-100 pt-5">
          {saved && <span className="flex items-center gap-1 text-sm font-medium text-emerald-700"><Check className="h-4 w-4" /> Saved</span>}
          <button onClick={save} disabled={saving} className="inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60">
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            {saving ? "Saving…" : "Save colors"}
          </button>
        </div>
      </div>
    </div>
  );
}
