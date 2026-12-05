import { websiteAlbums } from "@/shared/websitePictures";
import Link from "next/link";
import { Calendar } from "lucide-react";
import { focusDetails } from "@/shared/siteData";
import PageHero from "@/shared/components/PageHero";
import SectionHeader from "@/shared/components/SectionHeader";
import { connectDB } from "@/lib/mongodb";
import BlogModel from "@/lib/models/Blog";
import GalleryAlbumModel from "@/lib/models/GalleryAlbum";
import { FOCUS_TO_BLOG_CATEGORY, getCategoryColor } from "@/lib/blogCategories";
import { getConfiguredFocusAreas } from "@/lib/focusAreaSettings";

type FocusSlug = keyof typeof focusDetails;

export default async function FocusDetailPage({ slug }: { slug: FocusSlug }) {
  const detail = focusDetails[slug];
  const configuredFocusArea = (await getConfiguredFocusAreas()).find((area) => area.slug === slug);
  const heroImage = configuredFocusArea?.heroImage ?? detail.heroImage;
  let programmeAlbums = websiteAlbums.filter(album => album.focus === slug);
  try {
    await connectDB();
    const focusCategory: Record<string, string> = {
      "womens-empowerment": "Women Empowerment",
      education: "Education, Employment & Empowerment",
      health: "Health & Equality",
      "climate-change": "Combating Climate Change",
      "sustainable-development": "Sustainable Development",
    };
    const localSlugs = programmeAlbums.map((album) => album.slug);
    const managedAlbums = await GalleryAlbumModel.find({
      published: true,
      $or: [
        { focus: slug },
        { category: focusCategory[slug] },
        { slug: { $in: localSlugs } },
      ],
    }).sort({ createdAt: -1 }).lean();
    if (managedAlbums.length > 0) {
      const managedProgrammeAlbums = managedAlbums.map((album) => ({
        _id: String(album._id),
        slug: album.slug,
        name: album.name,
        focus: slug,
        category: album.category ?? "",
        description: album.description ?? "",
        coverImage: album.coverImage ?? album.photos[0]?.url ?? "",
        photos: album.photos.map((photo) => ({
          _id: String(photo._id),
          url: photo.url,
          caption: photo.caption ?? "",
          order: photo.order,
        })),
      }));
      const managedSlugs = new Set(managedProgrammeAlbums.map((album) => album.slug));
      programmeAlbums = [
        ...managedProgrammeAlbums,
        ...programmeAlbums.filter((album) => !managedSlugs.has(album.slug)),
      ];
    }
  } catch (error) {
    console.error("Unable to load managed focus albums:", error);
  }

  // Fetch related blog posts for this focus area
  const blogCategory = FOCUS_TO_BLOG_CATEGORY[slug as string];
  let relatedBlogs: {
    _id: string; title: string; slug: string; excerpt?: string;
    coverImage?: string; authorName: string; publishedAt?: Date;
  }[] = [];

  if (blogCategory) {
    await connectDB();
    relatedBlogs = await BlogModel.find({ category: blogCategory, status: "PUBLISHED" })
      .sort({ publishedAt: -1 })
      .limit(6)
      .lean()
      .then((docs) =>
        docs.map((d) => ({
          _id: String(d._id),
          title: d.title,
          slug: d.slug,
          excerpt: d.excerpt,
          coverImage: d.coverImage,
          authorName: d.authorName,
          publishedAt: d.publishedAt,
        }))
      );
  }

  await connectDB();
  const successStories = await BlogModel.find({ category: "Success Stories", status: "PUBLISHED" })
    .sort({ publishedAt: -1 })
    .limit(3)
    .lean();

  return (
    <>
      <PageHero
        title={detail.title}
        eyebrow={detail.eyebrow}
        description={detail.description}
        image={heroImage}
        cta={detail.cta}
        color={detail.color}
      />

      {/* Our Approach */}
      <section className="section">
        <SectionHeader title="Our Approach" description={detail.approachIntro} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {detail.approach.map(({ label, description, icon: Icon }) => (
            <div
              key={label}
              className="rounded-2xl border border-stone-100 p-6 shadow-sm"
            >
              <div
                className="grid h-14 w-14 place-items-center rounded-2xl"
                style={{ backgroundColor: detail.soft, color: detail.color }}
              >
                <Icon className="h-7 w-7" />
              </div>
              <p className="mt-4 font-bold text-stone-900">{label}</p>
              <p className="mt-2 text-sm leading-6 text-stone-500">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section pt-0">
        <SectionHeader title="Our Programmes in Pictures" description="Explore photographs from our work and communities." />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programmeAlbums.map(album => (
            <Link key={album.slug} href={`/gallery/${album.slug}`} className="group overflow-hidden rounded-2xl border border-stone-100 bg-white shadow-sm hover:shadow-lg transition">
              <img src={album.coverImage} alt={album.name} loading="lazy" className="h-56 w-full object-cover" />
              <div className="p-5">
                <h3 className="font-bold text-stone-900">{album.name}</h3>
                <p className="mt-2 text-sm text-emerald-700">View {album.photos.length} photos →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Our Impact */}
      <section className="px-5 pb-16 sm:px-8">
        <div
          className="mx-auto max-w-7xl rounded-2xl p-8 md:p-10"
          style={{ backgroundColor: detail.soft }}
        >
          <SectionHeader title="Our Impact" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {detail.impact.map((item) => (
              <div
                key={item.label}
                className="border-stone-300/70 text-center lg:border-r lg:last:border-r-0"
              >
                <p className="font-serif text-4xl font-bold" style={{ color: detail.color }}>
                  {item.value}
                </p>
                <p className="mt-2 text-sm font-bold text-stone-700">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Blog Posts from DB */}
      {relatedBlogs.length > 0 && (
        <section className="section pt-0">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              title="From Our Blog"
              description={`Latest articles and updates on ${detail.shortTitle}`}
              align="left"
            />
            <Link
              href={`/blogs?category=${encodeURIComponent(blogCategory)}`}
              className="shrink-0 text-sm font-bold text-emerald-700"
            >
              All {detail.shortTitle} Posts →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedBlogs.map((blog) => {
              const catColor = getCategoryColor(blogCategory);
              return (
                <Link
                  key={blog._id}
                  href={`/blogs/${blog.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-stone-100 bg-white shadow-sm hover:shadow-lg transition"
                >
                  {blog.coverImage ? (
                    <div className="h-44 overflow-hidden">
                      <img
                        src={blog.coverImage}
                        alt={blog.title}
                        className="h-full w-full object-cover transition group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div
                      className="h-44 flex items-center justify-center"
                      style={{ backgroundColor: detail.soft }}
                    >
                      <span className="text-4xl opacity-30">📝</span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <span
                      className={`mb-2 inline-block self-start rounded-full px-3 py-1 text-xs font-semibold ${catColor}`}
                    >
                      {blogCategory}
                    </span>
                    <h3 className="font-bold text-stone-900 group-hover:text-emerald-700 transition line-clamp-2">
                      {blog.title}
                    </h3>
                    {blog.excerpt && (
                      <p className="mt-1.5 text-sm text-stone-500 line-clamp-2 flex-1">
                        {blog.excerpt}
                      </p>
                    )}
                    {blog.publishedAt && (
                      <div className="mt-4 flex items-center gap-1.5 text-xs text-stone-400">
                        <Calendar className="h-3 w-3" />
                        {new Date(blog.publishedAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </div>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Success stories are managed and published through the backend. */}
      {successStories.length > 0 && (
        <section className="section pt-0">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeader title="Success Stories" align="left" />
            <Link href="/blogs/success-stories" className="text-sm font-bold text-emerald-700">
              View All Stories →
            </Link>
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {successStories.map(story => (
              <Link key={String(story._id)} href={`/blogs/${story.slug}`} className="group overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                {story.coverImage && (
                  <div className="aspect-[16/9] overflow-hidden">
                    <img src={story.coverImage} alt={story.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                )}
                <div className="p-5">
                  <h3 className="font-serif text-xl font-bold leading-snug text-stone-950">{story.title}</h3>
                  {story.excerpt && <p className="mt-2 text-sm text-stone-500 line-clamp-3">{story.excerpt}</p>}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* How You Can Help */}
      <section className="bg-stone-50 px-5 py-14 sm:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">How You Can Help</p>
            <h2 className="font-serif text-3xl font-bold text-stone-950">{detail.help.heading}</h2>
            <p className="mt-4 max-w-md leading-7 text-stone-600">{detail.help.text}</p>
            <Link
              href="/donate"
              className="btn mt-7 inline-flex text-white"
              style={{ backgroundColor: detail.color }}
            >
              Donate Now
            </Link>
          </div>
          <img
            src={heroImage}
            alt=""
            className="h-72 w-full rounded-2xl object-cover shadow-lg"
          />
        </div>
      </section>
    </>
  );
}
