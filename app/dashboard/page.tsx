import { requireAuth } from "@/lib/serverAuth";
import { connectDB } from "@/lib/mongodb";
import ProjectModel from "@/lib/models/Project";
import BlogModel from "@/lib/models/Blog";
import GalleryAlbumModel from "@/lib/models/GalleryAlbum";
import ContactQueryModel from "@/lib/models/ContactQuery";
import TaskModel from "@/lib/models/Task";
import UserModel from "@/lib/models/User";
import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import StatsCard from "@/shared/components/dashboard/StatsCard";
import StatusBadge from "@/shared/components/dashboard/StatusBadge";
import {
  BookOpen, CheckSquare, FolderOpen, Image, MessageSquare,
  Users, Activity, Clock, CalendarCheck,
} from "lucide-react";
import Link from "next/link";

export default async function DashboardHomePage() {
  const session = await requireAuth();
  const isVolunteer = session.role === "VOLUNTEER";

  await connectDB();

  if (isVolunteer) {
    // ── Volunteer view: only their assigned tasks ─────────────────────────
    const [myTasks, myPending, myCompleted] = await Promise.all([
      TaskModel.find({ assignedToId: session.userId }).sort({ createdAt: -1 }).limit(10).lean(),
      TaskModel.countDocuments({ assignedToId: session.userId, status: { $in: ["PENDING", "IN_PROGRESS"] } }),
      TaskModel.countDocuments({ assignedToId: session.userId, status: "COMPLETED" }),
    ]);

    return (
      <div>
        <DashboardTopBar title="My Dashboard" breadcrumbs={[{ label: "Dashboard" }]} />
        <div className="p-5 sm:p-7">
          <p className="mb-6 text-stone-500">
            Welcome back, <span className="font-semibold text-stone-900">{session.name}</span>.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-8">
            <StatsCard label="Pending Tasks"   value={myPending}   icon={Clock}         color="bg-amber-50 text-amber-700" />
            <StatsCard label="Completed Tasks" value={myCompleted} icon={CalendarCheck}  color="bg-emerald-50 text-emerald-700" />
            <StatsCard label="Total Assigned"  value={myTasks.length + myCompleted} icon={CheckSquare} color="bg-blue-50 text-blue-700" />
          </div>

          <div className="rounded-2xl border border-stone-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-bold text-stone-800">My Tasks</h3>
              <Link href="/dashboard/tasks" className="text-xs font-semibold text-emerald-700 hover:underline">
                View all
              </Link>
            </div>
            {myTasks.length === 0 ? (
              <p className="text-sm text-stone-400">No tasks assigned yet.</p>
            ) : (
              <ul className="space-y-3">
                {myTasks.map((t) => (
                  <li key={String(t._id)} className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-stone-800">{t.title}</p>
                      {t.dueDate && (
                        <p className="text-xs text-stone-400">
                          Due {new Date(t.dueDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                        </p>
                      )}
                    </div>
                    <StatusBadge status={t.status} size="sm" />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── Admin / Super Admin view ─────────────────────────────────────────────
  const [
    totalProjects, activeProjects, totalBlogs, totalAlbums,
    totalContacts, openContacts, completedTasks, pendingTasks, totalUsers,
    recentProjects, recentBlogs, recentContacts,
  ] = await Promise.all([
    ProjectModel.countDocuments(),
    ProjectModel.countDocuments({ status: "ACTIVE" }),
    BlogModel.countDocuments(),
    GalleryAlbumModel.countDocuments(),
    ContactQueryModel.countDocuments(),
    ContactQueryModel.countDocuments({ status: "OPEN" }),
    TaskModel.countDocuments({ status: "COMPLETED" }),
    TaskModel.countDocuments({ status: { $in: ["PENDING", "IN_PROGRESS"] } }),
    UserModel.countDocuments(),
    ProjectModel.find().sort({ createdAt: -1 }).limit(5).lean(),
    BlogModel.find().sort({ createdAt: -1 }).limit(5).lean(),
    ContactQueryModel.find().sort({ createdAt: -1 }).limit(5).lean(),
  ]);

  const stats = [
    { label: "Total Projects",   value: totalProjects,   icon: FolderOpen,    color: "bg-emerald-50 text-emerald-700" },
    { label: "Active Projects",  value: activeProjects,  icon: Activity,      color: "bg-blue-50 text-blue-700" },
    { label: "Blog Posts",       value: totalBlogs,      icon: BookOpen,      color: "bg-violet-50 text-violet-700" },
    { label: "Gallery Albums",   value: totalAlbums,     icon: Image,         color: "bg-orange-50 text-orange-700" },
    { label: "Contact Queries",  value: totalContacts,   icon: MessageSquare, color: "bg-rose-50 text-rose-700" },
    { label: "Open Queries",     value: openContacts,    icon: Clock,         color: "bg-amber-50 text-amber-700" },
    { label: "Completed Tasks",  value: completedTasks,  icon: CheckSquare,   color: "bg-teal-50 text-teal-700" },
    { label: "Total Users",      value: totalUsers,      icon: Users,         color: "bg-indigo-50 text-indigo-700" },
    { label: "Pending Tasks",    value: pendingTasks,    icon: Clock,         color: "bg-stone-50 text-stone-600" },
  ];

  return (
    <div>
      <DashboardTopBar title="Overview" breadcrumbs={[{ label: "Dashboard" }, { label: "Overview" }]} />
      <div className="p-5 sm:p-7">
        <section>
          <h2 className="mb-4 text-base font-bold text-stone-700">At a Glance</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <StatsCard key={s.label} label={s.label} value={s.value} icon={s.icon} color={s.color} />
            ))}
          </div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-stone-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-bold text-stone-800">Recent Projects</h3>
              <Link href="/dashboard/projects" className="text-xs font-semibold text-emerald-700 hover:underline">View all</Link>
            </div>
            {recentProjects.length === 0 ? (
              <p className="text-sm text-stone-400">No projects yet.</p>
            ) : (
              <ul className="space-y-3">
                {recentProjects.map((p) => (
                  <li key={String(p._id)} className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-stone-800">{p.title}</p>
                      <p className="text-xs text-stone-400">{p.location || "No location"}</p>
                    </div>
                    <StatusBadge status={p.status} size="sm" />
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-stone-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-bold text-stone-800">Recent Blogs</h3>
              <Link href="/dashboard/blogs" className="text-xs font-semibold text-emerald-700 hover:underline">View all</Link>
            </div>
            {recentBlogs.length === 0 ? (
              <p className="text-sm text-stone-400">No blogs yet.</p>
            ) : (
              <ul className="space-y-3">
                {recentBlogs.map((b) => (
                  <li key={String(b._id)} className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-stone-800">{b.title}</p>
                      <p className="text-xs text-stone-400">{b.authorName}</p>
                    </div>
                    <StatusBadge status={b.status} size="sm" />
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-stone-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-bold text-stone-800">Contact Queries</h3>
              <Link href="/dashboard/contacts" className="text-xs font-semibold text-emerald-700 hover:underline">View all</Link>
            </div>
            {recentContacts.length === 0 ? (
              <p className="text-sm text-stone-400">No queries yet.</p>
            ) : (
              <ul className="space-y-3">
                {recentContacts.map((c) => (
                  <li key={String(c._id)} className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-stone-800">{c.name}</p>
                      <p className="truncate text-xs text-stone-400">{c.subject}</p>
                    </div>
                    <StatusBadge status={c.status} size="sm" />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
