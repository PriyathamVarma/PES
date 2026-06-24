import { connectDB } from "@/lib/mongodb";
import BlogModel from "@/lib/models/Blog";
import PageHero from "@/shared/components/PageHero";
import Link from "next/link";
import { Calendar, User, Search } from "lucide-react";
import { BLOG_CATEGORIES } from "@/lib/blogCategories";

export const revalidate = 60;

const PAGE_SIZE = 9;

export default async function BlogsListPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; category?: string; page?: string }>;
}) {
  const params = await searchParams;
  const search = params.search || "";
  const category = params.category || "";
  const page = Math.max(1, parseInt(params.page || "1"));

  await connectDB();

  const query: Record<string, unknown> = { status: "PUBLISHED" };
  if (search) query.title = { $regex: search, $options: "i" };
  if (category) query.category = category;

  const [blogs, total] = await Promise.all([
    BlogModel.find(query)
      .sort({ publishedAt: -1 })
      .skip((page - 1) * PAGE_SIZE)
      .limit(PAGE_SIZE)
      .lean(),
    BlogModel.countDocuments(query),
  ]);

  const totalPages = Math.ceil(total / PAGE_SIZE);

  function buildUrl(overrides: Record<string, string | number>) {
    const p = new URLSearchParams();
    const merged: Record<string, string> = {
      ...(search ? { search } : {}),
      ...(category ? { category } : {}),
      ...(page > 1 ? { page: String(page) } : {}),
    };
    Object.assign(merged, Object.fromEntries(Object.entries(overrides).map(([k, v]) => [k, String(v)])));
    if (!merged.page || merged.page === "1") delete merged.page;
    if (!merged.search) delete merged.search;
    if (!merged.category) delete merged.category;
    for (const [k, v] of Object.entries(merged)) p.set(k, v);
    const qs = p.toString();
    return `/blogs${qs ? `?${qs}` : ""}`;
  }

  return (
    <>
      <PageHero
        title="Stories & Insights"
        description="Perspectives, updates, and stories from the communities we serve."
        image="https://images.unsplash.com/photo-1459908676235-d5f02a50184b?auto=format&fit=crop&w=1600&q=80"
        color="#064224"
      />

      <section className="section bg-white">
        <div className="mx-auto max-w-6xl">

          {/* Search bar */}
          <form method="get" action="/blogs" className="mb-8 flex flex-wrap gap-3">
            {category && <input type="hidden" name="category" value={category} />}
            <div className="relative flex-1 min-w-[200px] max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
              <input
                name="search"
                defaultValue={search}
                className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                placeholder="Search posts…"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              Search
            </button>
            {(search || category) && (
              <Link
                href="/blogs"
                className="rounded-xl border border-stone-200 px-4 py-2.5 text-sm text-stone-600 hover:bg-stone-50"
              >
                Clear
              </Link>
            )}
          </form>

          {/* Category filter tabs */}
          <div className="mb-8 flex flex-wrap gap-2">
            <Link
              href={buildUrl({ category: "", page: 1 })}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                !category
                  ? "bg-emerald-700 text-white"
                  : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
            >
              All
            </Link>
            {BLOG_CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                href={buildUrl({ category: c.label, page: 1 })}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                  category === c.label
                    ? "bg-emerald-700 text-white"
                    : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                }`}
              >
                {c.label}
              </Link>
            ))}
          </div>

          {/* Results count */}
          {(search || category) && (
            <p className="mb-6 text-sm text-stone-500">
              {total} {total === 1 ? "post" : "posts"} found
              {category ? ` in "${category}"` : ""}
              {search ? ` for "${search}"` : ""}
            </p>
          )}

          {blogs.length === 0 ? (
            <div className="py-20 text-center text-stone-400">
              <p className="text-lg font-semibold">No posts found.</p>
              <Link href="/blogs" className="mt-2 inline-block text-sm text-emerald-600 hover:underline">
                View all posts
              </Link>
            </div>
          ) : (
            <>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {blogs.map((b) => {
                  const catColor =
                    BLOG_CATEGORIES.find((c) => c.label === b.category)?.color ??
                    "bg-stone-100 text-stone-600";
                  return (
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
                        {b.category && (
                          <span className={`mb-2 inline-block self-start rounded-full px-3 py-1 text-xs font-semibold ${catColor}`}>
                            {b.category}
                          </span>
                        )}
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
                  );
                })}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-12 flex justify-center gap-2">
                  {page > 1 && (
                    <Link
                      href={buildUrl({ page: page - 1 })}
                      className="rounded-xl border border-stone-200 px-4 py-2 text-sm font-semibold text-stone-600 hover:bg-stone-50"
                    >
                      ← Prev
                    </Link>
                  )}
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <Link
                      key={p}
                      href={buildUrl({ page: p })}
                      className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                        p === page
                          ? "bg-emerald-700 text-white"
                          : "border border-stone-200 text-stone-600 hover:bg-stone-50"
                      }`}
                    >
                      {p}
                    </Link>
                  ))}
                  {page < totalPages && (
                    <Link
                      href={buildUrl({ page: page + 1 })}
                      className="rounded-xl border border-stone-200 px-4 py-2 text-sm font-semibold text-stone-600 hover:bg-stone-50"
                    >
                      Next →
                    </Link>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
