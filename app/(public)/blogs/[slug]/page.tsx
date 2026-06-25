import { connectDB } from "@/lib/mongodb";
import BlogModel from "@/lib/models/Blog";
import { notFound } from "next/navigation";
import { Calendar, Tag, User, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { getCategoryBySlug, BLOG_CATEGORIES } from "@/lib/blogCategories";
import PageHero from "@/shared/components/PageHero";

export const revalidate = 10;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const category = getCategoryBySlug(slug);
  if (category) {
    return {
      title: `${category.label} — PES Blog`,
      description: `Read our latest posts about ${category.label}`,
    };
  }

  await connectDB();
  const blog = await BlogModel.findOne({ slug, status: "PUBLISHED" }).lean();
  if (!blog) return { title: "Blog Not Found" };
  return {
    title: blog.seoTitle || blog.title,
    description: blog.seoDesc || blog.excerpt,
    openGraph: { images: blog.coverImage ? [blog.coverImage] : [] },
  };
}

export default async function BlogSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Check if slug matches a category
  const category = getCategoryBySlug(slug);

  if (category) {
    return <CategoryPage categoryLabel={category.label} categorySlug={slug} />;
  }

  // Individual blog post
  await connectDB();
  const blog = await BlogModel.findOne({ slug, status: "PUBLISHED" }).lean();
  if (!blog) notFound();

  return (
    <>
      {blog.coverImage && (
        <section className="relative overflow-hidden bg-stone-950 h-72 sm:h-96">
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-stone-950/20 to-transparent" />
        </section>
      )}

      <section className="section bg-white">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/blogs"
            className="mb-6 inline-flex items-center gap-2 text-sm text-stone-500 hover:text-emerald-700 transition"
          >
            <ArrowLeft className="h-4 w-4" /> Back to all posts
          </Link>

          {blog.category && (
            <Link
              href={`/blogs/${BLOG_CATEGORIES.find((c) => c.label === blog.category)?.slug ?? ""}`}
              className={`mb-4 inline-block rounded-full px-3 py-1.5 text-xs font-semibold ${
                BLOG_CATEGORIES.find((c) => c.label === blog.category)?.color ??
                "bg-stone-100 text-stone-600"
              }`}
            >
              {blog.category}
            </Link>
          )}

          <h1 className="font-serif text-3xl font-bold text-stone-950 sm:text-4xl">{blog.title}</h1>

          {blog.excerpt && (
            <p className="mt-3 text-lg text-stone-500 leading-relaxed">{blog.excerpt}</p>
          )}

          <div className="mt-5 flex flex-wrap gap-6 text-sm text-stone-400 pb-8 border-b border-stone-100">
            <span className="flex items-center gap-2">
              <User className="h-4 w-4" />
              {blog.authorName}
            </span>
            {blog.publishedAt && (
              <span className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {new Date(blog.publishedAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            )}
          </div>

          <article
            className="mt-8 prose prose-stone max-w-none prose-headings:font-serif prose-img:rounded-2xl"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {blog.tags.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center gap-2">
              <Tag className="h-4 w-4 text-stone-400" />
              {blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

// ——————————————————————————————————————————
// Category listing sub-component
// ——————————————————————————————————————————

async function CategoryPage({
  categoryLabel,
  categorySlug,
}: {
  categoryLabel: string;
  categorySlug: string;
}) {
  await connectDB();
  const blogs = await BlogModel.find({ category: categoryLabel, status: "PUBLISHED" })
    .sort({ publishedAt: -1 })
    .lean();

  const catColor =
    BLOG_CATEGORIES.find((c) => c.slug === categorySlug)?.color ?? "bg-stone-100 text-stone-600";

  return (
    <>
      <PageHero
        title={categoryLabel}
        description={`Read our latest posts about ${categoryLabel}`}
        image="https://images.unsplash.com/photo-1459908676235-d5f02a50184b?auto=format&fit=crop&w=1600&q=80"
        color="#064224"
        eyebrow="Category"
      />

      <section className="section bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-center gap-3">
            <Link
              href="/blogs"
              className="flex items-center gap-1.5 text-sm text-stone-500 hover:text-emerald-700 transition"
            >
              <ArrowLeft className="h-4 w-4" /> All Posts
            </Link>
            <span className="text-stone-300">/</span>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${catColor}`}>
              {categoryLabel}
            </span>
          </div>

          {blogs.length === 0 ? (
            <div className="py-20 text-center text-stone-400">
              <p className="text-lg font-semibold">No posts in this category yet.</p>
              <Link
                href="/blogs"
                className="mt-2 inline-block text-sm text-emerald-600 hover:underline"
              >
                View all posts
              </Link>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {blogs.map((b) => (
                <Link
                  key={String(b._id)}
                  href={`/blogs/${b.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-stone-100 bg-white shadow-sm hover:shadow-lg transition"
                >
                  {b.coverImage ? (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={b.coverImage}
                        alt={b.title}
                        className="h-full w-full object-cover transition group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="h-48 bg-emerald-50 flex items-center justify-center">
                      <span className="text-5xl opacity-30">📝</span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-bold text-stone-900 group-hover:text-emerald-700 transition line-clamp-2">
                      {b.title}
                    </h3>
                    {b.excerpt && (
                      <p className="mt-2 text-sm text-stone-500 line-clamp-2 flex-1">{b.excerpt}</p>
                    )}
                    <div className="mt-4 flex items-center gap-4 text-xs text-stone-400">
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {b.authorName}
                      </span>
                      {b.publishedAt && (
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(b.publishedAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
