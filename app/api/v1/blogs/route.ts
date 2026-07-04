export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import BlogModel from "@/lib/models/Blog";
import { requireApiAuth } from "@/lib/apiAuth";
import { getCategorySlugByLabel, CATEGORY_TO_FOCUS_PATH } from "@/lib/blogCategories";
import { z } from "zod";

const blogSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  coverImage: z.string().optional(),
  excerpt: z.string().optional(),
  content: z.string().default(""),
  userId: z.string().optional(),
  authorName: z.string().optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
  status: z.enum(["DRAFT", "PUBLISHED"]).optional(),
  featured: z.boolean().optional(),
  seoTitle: z.string().optional(),
  seoDesc: z.string().optional(),
});

export async function GET(req: NextRequest) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const search = searchParams.get("search") || "";
    const status = searchParams.get("status") || "";

    const query: Record<string, unknown> = {};
    if (search) query.title = { $regex: search, $options: "i" };
    if (status) query.status = status;

    const [blogs, total] = await Promise.all([
      BlogModel.find(query).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
      BlogModel.countDocuments(query),
    ]);
    return NextResponse.json({ blogs, total, page, pages: Math.ceil(total / limit) });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const body = await req.json();
    const parsed = blogSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });

    await connectDB();
    const existing = await BlogModel.findOne({ slug: parsed.data.slug });
    if (existing) return NextResponse.json({ error: "Slug already exists" }, { status: 409 });

    const blog = await BlogModel.create({
      ...parsed.data,
      authorName: parsed.data.authorName || "Admin",
      publishedAt: parsed.data.status === "PUBLISHED" ? new Date() : undefined,
    });

    if (parsed.data.status === "PUBLISHED") {
      revalidatePath("/blogs");
      revalidatePath("/");
      revalidatePath(`/blogs/${blog.slug}`);
      const catSlug = parsed.data.category ? getCategorySlugByLabel(parsed.data.category) : undefined;
      if (catSlug) revalidatePath(`/blogs/${catSlug}`);
      const focusPath = parsed.data.category ? CATEGORY_TO_FOCUS_PATH[parsed.data.category] : undefined;
      if (focusPath) revalidatePath(focusPath);
    }

    return NextResponse.json({ blog }, { status: 201 });
  } catch (err) {
    console.error("POST /api/v1/blogs:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
