import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import TaskModel from "@/lib/models/Task";
import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import TaskDetailClient from "./TaskDetailClient";

export default async function TaskDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connectDB();
  const task = await TaskModel.findById(id).lean();
  if (!task) notFound();

  const serialized = {
    ...task,
    _id: String(task._id),
    projectId: task.projectId ? String(task.projectId) : undefined,
    assignedToId: task.assignedToId ? String(task.assignedToId) : undefined,
    createdById: String(task.createdById),
    dueDate: task.dueDate?.toISOString(),
    createdAt: task.createdAt.toISOString(),
    updatedAt: task.updatedAt.toISOString(),
    comments: task.comments.map((c) => ({
      ...c,
      _id: String(c._id),
      userId: String(c.userId),
      createdAt: c.createdAt.toISOString(),
    })),
  };

  return (
    <div>
      <DashboardTopBar
        title={task.title}
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Tasks", href: "/dashboard/tasks" }, { label: task.title }]}
      />
      <div className="p-5 sm:p-7">
        <TaskDetailClient task={serialized} role="SUPER_ADMIN" currentUserId="" currentUserName="Admin" />
      </div>
    </div>
  );
}
