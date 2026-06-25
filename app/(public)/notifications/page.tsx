import { connectDB } from "@/lib/mongodb";
import AnnouncementModel from "@/lib/models/Announcement";
import SectionHeader from "@/shared/components/SectionHeader";
import Link from "next/link";
import { Calendar, ExternalLink } from "lucide-react";

export const revalidate = 30;

export default async function NotificationsPage() {
  await connectDB();
  const announcements = await AnnouncementModel
    .find({ isActive: true })
    .sort({ order: 1, createdAt: -1 })
    .lean();

  return (
    <>
      {/* Page header */}
      <div className="bg-stone-950 px-5 py-10 text-white sm:px-8 lg:px-16">
        <p className="text-xs font-bold uppercase tracking-widest text-white/60">PES</p>
        <h1 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">Notifications</h1>
        <p className="mt-2 text-sm text-white/60">
          <Link href="/" className="hover:text-white">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-white/90">Notifications</span>
        </p>
      </div>

      <div className="section">
        {announcements.length === 0 ? (
          <div className="py-20 text-center text-stone-500">
            <p className="text-lg font-medium">No notifications at this time.</p>
            <p className="mt-2 text-sm">Check back later for updates.</p>
          </div>
        ) : (
          <div className="space-y-5">
            {announcements.map((a) => (
              <div
                key={String(a._id)}
                className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <h2 className="font-bold text-stone-900 text-lg leading-snug">{a.title}</h2>
                  <time className="flex items-center gap-1 shrink-0 text-xs text-stone-400 mt-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(a.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric", month: "short", year: "numeric",
                    })}
                  </time>
                </div>
                {a.content && (
                  <div
                    className="mt-4 prose prose-stone prose-sm max-w-none"
                    dangerouslySetInnerHTML={{ __html: a.content }}
                  />
                )}
                {a.link && (
                  <a
                    href={a.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    View Details
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
