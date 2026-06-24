import { connectDB } from "@/lib/mongodb";
import TaskModel from "@/lib/models/Task";
import UserModel from "@/lib/models/User";
import ProjectModel from "@/lib/models/Project";
import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import TasksClient from "./TasksClient";
import Link from "next/link";
import { Plus } from "lucide-react";

export default async function TasksPage() {
  await connectDB();

  const [tasks, volunteers, projects] = await Promise.all([
    TaskModel.find().sort({ createdAt: -1 }).lean(),
    UserModel.find({ role: "VOLUNTEER", isActive: true }, { password: 0 }).lean(),
    ProjectModel.find({}, { title: 1, slug: 1 }).lean(),
  ]);

  const serialized = {
    tasks: tasks.map((t) => ({
      ...t,
      _id: String(t._id),
      projectId: t.projectId ? String(t.projectId) : undefined,
      assignedToId: t.assignedToId ? String(t.assignedToId) : undefined,
      createdById: String(t.createdById),
      dueDate: t.dueDate?.toISOString(),
      createdAt: t.createdAt.toISOString(),
      updatedAt: t.updatedAt.toISOString(),
      comments: t.comments.map((c) => ({ ...c, _id: String(c._id), userId: String(c.userId), createdAt: c.createdAt.toISOString() })),
    })),
    volunteers: volunteers.map((v) => ({ _id: String(v._id), name: v.name, email: v.email })),
    projects: projects.map((p) => ({ _id: String(p._id), title: p.title })),
  };

  return (
    <div>
      <DashboardTopBar
        title="Tasks"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Tasks" }]}
        actions={
          <Link href="/dashboard/tasks/new" className="flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white shadow hover:bg-emerald-800">
            <Plus className="h-4 w-4" /> New Task
          </Link>
        }
      />
      <div className="p-5 sm:p-7">
        <TasksClient {...serialized} role="SUPER_ADMIN" currentUserId="" />
      </div>
    </div>
  );
}
