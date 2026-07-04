import { requireAuth } from "@/lib/serverAuth";
import { connectDB } from "@/lib/mongodb";
import ProjectModel from "@/lib/models/Project";
import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import ProjectsClient from "./ProjectsClient";
import Link from "next/link";
import { Plus } from "lucide-react";

export default async function ProjectsPage() {
  await requireAuth(["SUPER_ADMIN", "ADMIN"]);
  await connectDB();
  const projects = await ProjectModel.find().sort({ createdAt: -1 }).lean();
  const serialized = projects.map((p) => ({
    ...p,
    _id: String(p._id),
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
    startDate: p.startDate?.toISOString(),
    endDate: p.endDate?.toISOString(),
  }));

  return (
    <div>
      <DashboardTopBar
        title="Projects"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Projects" }]}
        actions={
          <Link
            href="/dashboard/projects/new"
            className="flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white shadow transition hover:bg-emerald-800"
          >
            <Plus className="h-4 w-4" />
            New Project
          </Link>
        }
      />
      <div className="p-5 sm:p-7">
        <ProjectsClient projects={serialized} role="SUPER_ADMIN" />
      </div>
    </div>
  );
}
