import { requireAuth } from "@/lib/serverAuth";
import { connectDB } from "@/lib/mongodb";
import TaskModel from "@/lib/models/Task";
import UserModel from "@/lib/models/User";
import ProjectModel from "@/lib/models/Project";
import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import TasksClient from "./TasksClient";
import Link from "next/link";
import { Plus } from "lucide-react";
import { can, type UserRole } from "@/lib/rbac";

export default async function TasksPage() {
  const session    = await requireAuth();
  const role       = session.role as UserRole;
  const isVolunteer = role === "VOLUNTEER";

  await connectDB();

  // Volunteers only see tasks assigned to them
  const taskQuery = isVolunteer ? { assignedToId: session.userId } : {};

  const [tasks, users, projects] = await Promise.all([
    TaskModel.find(taskQuery).sort({ createdAt: -1 }).lean(),
    // Volunteers don't need the full user list (they can't assign tasks)
    isVolunteer
      ? Promise.resolve([])
      : UserModel.find({ isActive: true }, { password: 0 }).lean(),
    isVolunteer
      ? Promise.resolve([])
      : ProjectModel.find({}, { title: 1, slug: 1 }).lean(),
  ]);

  const serialized = {
    tasks: tasks.map((t) => ({
      ...t,
      _id:          String(t._id),
      projectId:    t.projectId    ? String(t.projectId)    : undefined,
      assignedToId: t.assignedToId ? String(t.assignedToId) : undefined,
      createdById:  String(t.createdById),
      dueDate:      t.dueDate?.toISOString(),
      createdAt:    t.createdAt.toISOString(),
      updatedAt:    t.updatedAt.toISOString(),
      comments:     t.comments.map((c) => ({
        ...c,
        _id:       String(c._id),
        userId:    String(c.userId),
        createdAt: c.createdAt.toISOString(),
      })),
    })),
    volunteers: users.map((v) => ({ _id: String(v._id), name: v.name, email: v.email })),
    projects:   projects.map((p) => ({ _id: String(p._id), title: p.title })),
  };

  return (
    <div>
      <DashboardTopBar
        title={isVolunteer ? "My Tasks" : "Tasks"}
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Tasks" }]}
        actions={
          can(role, "tasks.create") ? (
            <Link
              href="/dashboard/tasks/new"
              className="flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white shadow hover:bg-emerald-800"
            >
              <Plus className="h-4 w-4" /> New Task
            </Link>
          ) : undefined
        }
      />
      <div className="p-5 sm:p-7">
        <TasksClient {...serialized} role={role} currentUserId={session.userId} />
      </div>
    </div>
  );
}
