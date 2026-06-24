import { connectDB } from "@/lib/mongodb";
import ProjectModel from "@/lib/models/Project";
import { notFound } from "next/navigation";
import { Calendar, MapPin, Tag } from "lucide-react";
import type { Metadata } from "next";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  await connectDB();
  const { slug } = await params;
  const project = await ProjectModel.findOne({ slug, published: true }).lean();
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.seoTitle || project.title,
    description: project.seoDesc || project.shortDesc,
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  await connectDB();
  const { slug } = await params;
  const project = await ProjectModel.findOne({ slug, published: true }).lean();
  if (!project) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-stone-950 min-h-[380px] flex items-end">
        {project.featuredImage && (
          <img src={project.featuredImage} alt={project.title} className="absolute inset-0 h-full w-full object-cover" />
        )}
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative px-5 py-12 sm:px-8 max-w-5xl mx-auto w-full">
          {project.category && (
            <span className="mb-3 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white/90 backdrop-blur-sm">
              {project.category}
            </span>
          )}
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl lg:text-5xl">{project.title}</h1>
          <p className="mt-3 max-w-2xl text-white/80">{project.shortDesc}</p>
          <div className="mt-5 flex flex-wrap gap-5 text-sm text-white/70">
            {project.location && <span className="flex items-center gap-2"><MapPin className="h-4 w-4" />{project.location}</span>}
            {project.startDate && <span className="flex items-center gap-2"><Calendar className="h-4 w-4" />Started {new Date(project.startDate).toLocaleDateString("en-IN", { year: "numeric", month: "long" })}</span>}
            <span className={`rounded-full px-3 py-0.5 text-xs font-bold ${project.status === "ACTIVE" ? "bg-emerald-500/80 text-white" : "bg-white/20 text-white"}`}>
              {project.status}
            </span>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="mx-auto max-w-4xl">
          <div className="prose prose-stone max-w-none">
            {project.fullDesc.split("\n").map((para, i) => para.trim() && <p key={i}>{para}</p>)}
          </div>

          {project.galleryImages.length > 0 && (
            <div className="mt-12">
              <h2 className="font-serif text-2xl font-bold text-stone-900 mb-5">Photo Gallery</h2>
              <div className="grid gap-3 grid-cols-2 md:grid-cols-3">
                {project.galleryImages.map((img, i) => (
                  <img key={i} src={img} alt={`${project.title} photo ${i + 1}`} className="rounded-2xl object-cover h-52 w-full" />
                ))}
              </div>
            </div>
          )}

          {project.endDate && (
            <div className="mt-8 rounded-2xl bg-stone-50 p-5 text-sm text-stone-600">
              <p><strong>Project Duration:</strong> {project.startDate ? new Date(project.startDate).toLocaleDateString("en-IN", { year: "numeric", month: "long" }) : "—"} to {new Date(project.endDate).toLocaleDateString("en-IN", { year: "numeric", month: "long" })}</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
