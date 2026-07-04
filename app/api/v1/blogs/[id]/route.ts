export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireApiAuth } from "@/lib/apiAuth";
import { connectDB } from "@/lib/mongodb";
import BlogModel from "@/lib/models/Blog";
import { getCategorySlugByLabel, CATEGORY_TO_FOCUS_PATH } from "@/lib/blogCategories";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    await connectDB();
    const { id } = await params;
    const blog = await BlogModel.findById(id).lean();
    if (!blog) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ blog });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const { id } = await params;
    const body = await req.json();
    await connectDB();

    if (body.status === "PUBLISHED") {
      body.publishedAt = body.publishedAt || new Date().toISOString();
    }

    const blog = await BlogModel.findByIdAndUpdate(id, body, { new: true });
    if (!blog) return NextResponse.json({ error: "Not found" }, { status: 404 });

    // Always revalidate so publish/unpublish/edit reflects immediately
    revalidatePath("/blogs");
    revalidatePath("/");
    revalidatePath(`/blogs/${blog.slug}`);
    const catSlug = blog.category ? getCategorySlugByLabel(blog.category) : undefined;
    if (catSlug) revalidatePath(`/blogs/${catSlug}`);
    const focusPath = blog.category ? CATEGORY_TO_FOCUS_PATH[blog.category] : undefined;
    if (focusPath) revalidatePath(focusPath);

    return NextResponse.json({ blog });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const { id } = await params;
    await connectDB();
    const blog = await BlogModel.findByIdAndDelete(id).lean();
    if (blog) {
      revalidatePath("/blogs");
      revalidatePath("/");
      revalidatePath(`/blogs/${blog.slug}`);
      const catSlug = blog.category ? getCategorySlugByLabel(blog.category) : undefined;
      if (catSlug) revalidatePath(`/blogs/${catSlug}`);
      const focusPath = blog.category ? CATEGORY_TO_FOCUS_PATH[blog.category] : undefined;
      if (focusPath) revalidatePath(focusPath);
    }
    return NextResponse.json({ message: "Deleted" });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
