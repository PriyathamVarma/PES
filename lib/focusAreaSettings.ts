import { connectDB } from "@/lib/mongodb";
import SiteSettingsModel from "@/lib/models/SiteSettings";
import { focusAreas, focusDetails } from "@/shared/siteData";

export async function getConfiguredFocusAreas() {
  let saved = new Map<string, { slug: string; color: string; soft: string; heroImage?: string }>();
  try {
    await connectDB();
    const settings = await SiteSettingsModel.findOne({ key: "default" }).lean();
    saved = new Map((settings?.focusAreas ?? []).map((area) => [area.slug, area]));
  } catch (error) {
    // Public pages should remain available during a database outage/build without custom overrides.
    console.error("Unable to load focus area colors:", error);
  }

  return focusAreas.map((area) => ({
    ...area,
    color: saved.get(area.slug)?.color ?? area.color,
    soft: saved.get(area.slug)?.soft ?? area.soft,
    heroImage: saved.get(area.slug)?.heroImage || focusDetails[area.slug as keyof typeof focusDetails]?.heroImage,
  }));
}

export function getDefaultFocusAreaColors() {
  return focusAreas.map(({ slug, color, soft }) => ({ slug, color, soft, heroImage: focusDetails[slug as keyof typeof focusDetails]?.heroImage }));
}
