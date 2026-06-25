export const BLOG_CATEGORIES = [
  { label: "Women Empowerment", slug: "women-empowerment", color: "bg-pink-50 text-pink-700" },
  { label: "Environment",       slug: "environment",       color: "bg-green-50 text-green-700" },
  { label: "Education",         slug: "education",         color: "bg-blue-50 text-blue-700" },
  { label: "Health",            slug: "health",            color: "bg-red-50 text-red-700" },
  { label: "Rural Development", slug: "rural-development", color: "bg-amber-50 text-amber-700" },
  { label: "Success Stories",   slug: "success-stories",   color: "bg-emerald-50 text-emerald-700" },
  { label: "Events & Activities", slug: "events-activities", color: "bg-violet-50 text-violet-700" },
  { label: "News & Updates",    slug: "news-updates",      color: "bg-sky-50 text-sky-700" },
] as const;

export type BlogCategoryLabel = typeof BLOG_CATEGORIES[number]["label"];
export type BlogCategorySlug  = typeof BLOG_CATEGORIES[number]["slug"];

export function getCategoryBySlug(slug: string) {
  return BLOG_CATEGORIES.find((c) => c.slug === slug);
}

export function getCategoryColor(label: string): string {
  return BLOG_CATEGORIES.find((c) => c.label === label)?.color ?? "bg-stone-100 text-stone-600";
}

export function getCategorySlugByLabel(label: string): string | undefined {
  return BLOG_CATEGORIES.find((c) => c.label === label)?.slug;
}

// Maps focus-area route slugs → blog category labels
export const FOCUS_TO_BLOG_CATEGORY: Record<string, string> = {
  "womens-empowerment": "Women Empowerment",
  "education": "Education",
  "health": "Health",
  "climate-change": "Environment",
  "sustainable-development": "Rural Development",
};

// Maps blog category labels → focus-area route paths (for revalidatePath)
export const CATEGORY_TO_FOCUS_PATH: Record<string, string> = {
  "Women Empowerment": "/focus/womens-empowerment",
  "Education": "/focus/education",
  "Health": "/focus/health",
  "Environment": "/focus/climate-change",
  "Rural Development": "/focus/sustainable-development",
};
