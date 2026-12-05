import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play, Calendar } from "lucide-react";
import FocusCard from "@/shared/components/FocusCard";
import SectionHeader from "@/shared/components/SectionHeader";
import StatBand from "@/shared/components/StatBand";
import NotificationsMarquee from "@/shared/components/NotificationsMarquee";
import { values } from "@/shared/siteData";
import { getConfiguredFocusAreas } from "@/lib/focusAreaSettings";
import { getPublicLeadership } from "@/lib/leadership";
import { connectDB } from "@/lib/mongodb";
import BlogModel from "@/lib/models/Blog";
import ProjectModel from "@/lib/models/Project";
import AnnouncementModel from "@/lib/models/Announcement";
import VolunteerStoryModel from "@/lib/models/VolunteerStory";
import { BLOG_CATEGORIES } from "@/lib/blogCategories";
import VolunteerStoriesSection, { type VolunteerStoryData } from "@/shared/components/VolunteerStoriesSection";

export const revalidate = 60;
export const dynamic = "force-dynamic";

export default async function HomePage() {
  await connectDB();
  const focusAreas = await getConfiguredFocusAreas();
  const leadership = await getPublicLeadership();

  const [featuredBlogs, successStories, marqueeItems, homepageProjects, volunteerStoriesRaw] = await Promise.all([
    BlogModel.find({ status: "PUBLISHED", featured: true })
      .sort({ publishedAt: -1 })
      .limit(3)
      .lean(),
    BlogModel.find({ status: "PUBLISHED", category: "Success Stories" })
      .sort({ publishedAt: -1 })
      .limit(3)
      .lean(),
    AnnouncementModel.find({ isActive: true, showInMarquee: true })
      .sort({ order: 1, createdAt: -1 })
      .lean(),
    ProjectModel.find({ published: true, displayOnHomepage: true })
      .sort({ createdAt: -1 })
      .limit(6)
      .lean(),
    VolunteerStoryModel.find({ isActive: true })
      .sort({ displayOrder: 1, createdAt: -1 })
      .lean(),
  ]);

  const volunteerStories: VolunteerStoryData[] = volunteerStoriesRaw.map((s) => ({
    _id:           String(s._id),
    volunteerName: s.volunteerName,
    role:          s.role,
    videoId:       s.videoId,
    description:   s.description,
  }));

  return (
    <>
      {/* ─── Hero ─── */}
      <section className="relative overflow-hidden bg-stone-950">
        <img
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1800&q=80"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 photo-overlay" />
        <div className="relative grid min-h-[620px] items-center px-5 py-20 sm:px-8 lg:px-16">
          <div className="max-w-2xl text-white">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-white/75">
              Sustainability through Empowerment
            </p>
            <h1 className="font-serif text-5xl font-bold leading-[1.04] drop-shadow-sm sm:text-6xl lg:text-7xl">
              Creating Change. Sustaining Progress
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/86">
              PES works with communities and partners to turn development challenges into practical, sustainable solutions
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/focus" className="btn btn-primary">
                Explore Our Work <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/donate" className="btn bg-white text-emerald-800">
                Donate Now
              </Link>
            </div>
          </div>
          <Link
            href="#stories"
            className="absolute bottom-10 right-8 hidden items-center gap-3 text-sm font-bold text-white md:flex"
          >
            <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-emerald-800">
              <Play className="ml-0.5 h-4 w-4 fill-current" />
            </span>
            Watch Our Story
          </Link>
        </div>
      </section>

      <StatBand />

      {/* ─── Focus Areas ─── */}
      <section className="section bg-white">
        <SectionHeader
          title="Our Focus Areas"
          description="Our work responds to the interconnected challenges communities face. From empowering women and enabling education to strengthening health, protecting our environment and advancing sustainable development, PES works across five focus areas to create meaningful and lasting change."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {focusAreas.map((area) => (
            <FocusCard key={area.slug} area={area} />
          ))}
        </div>
      </section>

      {/* ─── CSR Programmes ─── */}
      <section className="bg-stone-100 px-5 py-10 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-stone-500">Our CSR Programmes</p>
          <p className="mt-1 text-center text-sm text-stone-400">Corporate Social Responsibility partnerships for sustainable development</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-8 sm:flex-row sm:gap-12">
            <Link href="/contact" className="group flex flex-col items-center gap-3 transition hover:-translate-y-1">
              <div className="overflow-hidden rounded-2xl shadow-md transition group-hover:shadow-lg">
                <Image
                  src="/images/CSR%20Logo%201.png"
                  alt="PES CSR Programme — Synergy Driven Partnerships for Sustainable Development"
                  width={260}
                  height={260}
                  className="h-44 w-44 object-contain sm:h-52 sm:w-52"
                />
              </div>
            </Link>
            <Link href="/contact" className="group flex flex-col items-center gap-3 transition hover:-translate-y-1">
              <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-md transition group-hover:shadow-lg">
                <Image
                  src="/images/CSR%20Logo%202.png"
                  alt="PES CSR Programme — Synergy Driven Partnerships for Sustainable Development"
                  width={260}
                  height={260}
                  className="h-44 w-44 object-contain sm:h-52 sm:w-52"
                />
              </div>
            </Link>
          </div>
          <div className="mt-6 text-center">
            <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800">
              Partner with us for CSR <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Notifications Marquee ─── */}
      {marqueeItems.length > 0 && (
        <section className="bg-stone-50 px-5 py-10 sm:px-8 lg:px-16">
          <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[1fr_300px]">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">Stay Informed</p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-stone-950 sm:text-4xl">
                Latest Announcements
              </h2>
              <p className="mt-4 max-w-lg text-stone-500 leading-7">
                Keep up with our latest job openings, tenders, events, and programme updates.
              </p>
              <Link
                href="/notifications"
                className="mt-6 inline-flex items-center gap-2 font-bold text-emerald-700 hover:text-emerald-800"
              >
                View all notifications <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <NotificationsMarquee
              items={marqueeItems.map((a) => ({
                _id: String(a._id),
                title: a.title,
                link: a.link,
              }))}
            />
          </div>
        </section>
      )}

      {/* ─── About ─── */}
      <section className="section bg-stone-50">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
          <div className="overflow-hidden rounded-2xl shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1200&q=80"
              alt=""
              className="h-[420px] w-full object-cover"
            />
          </div>
          <div>
            <SectionHeader
              align="left"
              eyebrow="About Us"
              title="Development that begins with people."
              description="For over two decades, PES has worked with communities to address real-world challenges across education, livelihoods, health, women's empowerment and environmental sustainability. We bring people, resources and partnerships together to create practical solutions, build local capability and enable lasting change"
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {values.slice(0, 4).map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-white p-4 shadow-sm"
                >
                  <Icon className="h-6 w-6 text-emerald-700" />
                  <span className="font-bold text-stone-800">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Featured Projects (from DB) ─── */}
      {homepageProjects.length > 0 && (
        <section className="section bg-white">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              align="left"
              eyebrow="Our Work"
              title="Featured Projects"
              description="Initiatives making a measurable difference in communities across India."
            />
            <Link href="/projects" className="shrink-0 font-bold text-emerald-700">
              All Projects →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {homepageProjects.map((project) => (
              <Link
                key={String(project._id)}
                href={`/projects/${project.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stone-100 bg-white shadow-sm hover:shadow-lg transition"
              >
                {project.featuredImage ? (
                  <div className="h-44 overflow-hidden">
                    <img
                      src={project.featuredImage}
                      alt={project.title}
                      className="h-full w-full object-cover transition group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="h-44 bg-emerald-50 flex items-center justify-center">
                    <span className="text-4xl opacity-25">🌱</span>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  {project.category && (
                    <span className="mb-2 inline-block self-start rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      {project.category}
                    </span>
                  )}
                  <h3 className="font-bold text-stone-900 group-hover:text-emerald-700 transition line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-stone-500 line-clamp-2 flex-1">{project.shortDesc}</p>
                  {project.location && (
                    <p className="mt-3 text-xs text-stone-400">{project.location}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ─── Featured Blog Posts (from DB) ─── */}
      {featuredBlogs.length > 0 && (
        <section className="section bg-stone-50">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              align="left"
              eyebrow="From Our Blog"
              title="Latest Insights & Updates"
              description="Perspectives, news, and updates from our work in the field."
            />
            <Link href="/blogs" className="shrink-0 font-bold text-emerald-700">
              All Posts →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredBlogs.map((blog) => {
              const catColor =
                BLOG_CATEGORIES.find((c) => c.label === blog.category)?.color ??
                "bg-stone-100 text-stone-600";
              return (
                <Link
                  key={String(blog._id)}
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
                    <div className="h-44 bg-emerald-50 flex items-center justify-center">
                      <span className="text-4xl opacity-25">📝</span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    {blog.category && (
                      <span className={`mb-2 inline-block self-start rounded-full px-3 py-1 text-xs font-semibold ${catColor}`}>
                        {blog.category}
                      </span>
                    )}
                    <h3 className="font-bold text-stone-900 group-hover:text-emerald-700 transition line-clamp-2">
                      {blog.title}
                    </h3>
                    {blog.excerpt && (
                      <p className="mt-1.5 text-sm text-stone-500 line-clamp-2 flex-1">{blog.excerpt}</p>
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

      {/* ─── CTA Band ─── */}
      <section className="bg-[#04381f] px-5 py-14 text-white sm:px-8 lg:px-16">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">Be the Change</h2>
            <p className="mt-4 max-w-2xl text-white/75">
              Your support helps us build stronger communities and a more equitable world for all.
            </p>
          </div>
          <Link href="/donate" className="btn bg-white text-emerald-800">
            Support a Cause
          </Link>
        </div>
      </section>

      {/* ─── Success Stories (from DB) ─── */}
      {successStories.length > 0 && (
        <section className="section bg-white">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              align="left"
              eyebrow="Success Stories"
              title="Voices from the Community"
              description="Real stories of transformation shared by the people we work with."
            />
            <Link
              href="/blogs/success-stories"
              className="shrink-0 font-bold text-emerald-700"
            >
              All Stories →
            </Link>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {successStories.map((blog) => (
              <Link
                key={String(blog._id)}
                href={`/blogs/${blog.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stone-100 bg-white shadow-sm hover:shadow-lg transition"
              >
                {blog.coverImage ? (
                  <div className="h-52 overflow-hidden">
                    <img
                      src={blog.coverImage}
                      alt={blog.title}
                      className="h-full w-full object-cover transition group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="h-52 bg-emerald-50 flex items-center justify-center">
                    <span className="text-5xl opacity-25">🌟</span>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <span className="mb-2 inline-block self-start rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    Success Story
                  </span>
                  <h3 className="font-bold text-stone-900 group-hover:text-emerald-700 transition line-clamp-2">
                    {blog.title}
                  </h3>
                  {blog.excerpt && (
                    <p className="mt-2 text-sm text-stone-500 line-clamp-3 flex-1">{blog.excerpt}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ─── Volunteer Stories (from DB) ─── */}
      <VolunteerStoriesSection stories={volunteerStories} />

      {/* ─── Leadership ─── */}
      <section className="section bg-white">
        <SectionHeader
          title="Leadership Team"
          description="A mission-led team bringing program, finance and community development expertise together."
        />
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {leadership.map((leader) => (
            <div key={leader.title} className="text-center">
              <img src={leader.image} alt={leader.title} className="mx-auto h-44 w-44 rounded-2xl object-cover shadow-md" />
              <h3 className="mt-4 font-serif text-xl font-bold text-stone-950">{leader.title}</h3>
              {leader.role && <p className="text-sm font-semibold text-stone-500">{leader.role}</p>}
              {leader.description && <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-stone-500">{leader.description}</p>}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
