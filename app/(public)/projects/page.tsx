import { connectDB } from "@/lib/mongodb";
import ProjectModel from "@/lib/models/Project";
import PageHero from "@/shared/components/PageHero";
import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";

export const revalidate = 60;

export default async function ProjectsListPage() {
  await connectDB();
  const projects = await ProjectModel.find({ published: true }).sort({ createdAt: -1 }).lean();

  return (
    <>
      <PageHero
        title="Our Projects"
        description="Explore the initiatives we're driving to create lasting impact across communities."
        image="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=80"
        color="#064224"
      />
      <section className="section bg-white">
        <div className="mx-auto max-w-6xl">
          {projects.length === 0 ? (
            <div className="py-20 text-center text-stone-400">
              <p className="text-lg font-semibold">No projects published yet. Check back soon.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <Link key={String(p._id)} href={`/projects/${p.slug}`} className="group overflow-hidden rounded-2xl border border-stone-100 bg-white shadow-sm hover:shadow-lg transition">
                  {p.featuredImage ? (
                    <div className="h-48 overflow-hidden">
                      <img src={p.featuredImage} alt={p.title} className="h-full w-full object-cover transition group-hover:scale-105" />
                    </div>
                  ) : (
                    <div className="h-48 bg-emerald-50 flex items-center justify-center">
                      <span className="text-4xl">🌱</span>
                    </div>
                  )}
                  <div className="p-5">
                    {p.category && (
                      <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 mb-2">
                        {p.category}
                      </span>
                    )}
                    <h3 className="font-bold text-stone-900 group-hover:text-emerald-700 transition">{p.title}</h3>
                    <p className="mt-1.5 text-sm text-stone-500 line-clamp-2">{p.shortDesc}</p>
                    <div className="mt-3 flex flex-wrap gap-3 text-xs text-stone-400">
                      {p.location && <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{p.location}</span>}
                      {p.startDate && <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(p.startDate).getFullYear()}</span>}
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
