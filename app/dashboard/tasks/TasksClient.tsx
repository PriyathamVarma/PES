"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, Edit, Trash2 } from "lucide-react";
import StatusBadge from "@/shared/components/dashboard/StatusBadge";
import ConfirmDialog from "@/shared/components/dashboard/ConfirmDialog";
import EmptyState from "@/shared/components/dashboard/EmptyState";
import { can, type UserRole } from "@/lib/rbac";
import toast from "react-hot-toast";

interface Task {
  _id: string; title: string; description?: string; assignedToName?: string; assignedToId?: string;
  dueDate?: string; priority: string; status: string; projectId?: string; createdAt: string;
}

interface Props {
  tasks: Task[]; volunteers: { _id: string; name: string }[]; projects: { _id: string; title: string }[];
  role: UserRole; currentUserId: string;
}

const PRIORITY_COLORS: Record<string, string> = {
  LOW: "text-stone-400", MEDIUM: "text-amber-500", HIGH: "text-orange-500", URGENT: "text-red-600",
};

export default function TasksClient({ tasks: initial, role, currentUserId }: Props) {
  const [tasks, setTasks] = useState(initial);
  const [filter, setFilter] = useState("ALL");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = tasks.filter((t) => filter === "ALL" || t.status === filter);

  async function updateStatus(id: string, status: string) {
    try {
      const res = await fetch(`/api/v1/tasks/${id}`, {
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error();
      setTasks((prev) => prev.map((t) => t._id === id ? { ...t, status } : t));
      toast.success("Task updated");
    } catch { toast.error("Failed to update task"); }
  }

  async function handleDelete() {
    if (!deleteId) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/v1/tasks/${deleteId}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setTasks((prev) => prev.filter((t) => t._id !== deleteId));
      toast.success("Task deleted");
    } catch { toast.error("Failed to delete task"); }
    finally { setDeleting(false); setDeleteId(null); }
  }

  return (
    <>
      <ConfirmDialog isOpen={!!deleteId} title="Delete Task" message="This task will be permanently deleted." onConfirm={handleDelete} onCancel={() => setDeleteId(null)} loading={deleting} />

      <div className="mb-5 flex flex-wrap gap-2">
        {["ALL", "PENDING", "IN_PROGRESS", "COMPLETED", "REJECTED"].map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${filter === s ? "bg-emerald-700 text-white" : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-50"}`}>
            {s === "ALL" ? "All" : s === "IN_PROGRESS" ? "In Progress" : s.charAt(0) + s.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No tasks found" description={can(role, "tasks.create") ? "Create and assign tasks to volunteers." : "No tasks assigned to you yet."} action={can(role, "tasks.create") ? <Link href="/dashboard/tasks/new" className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-800">Create Task</Link> : undefined} />
      ) : (
        <div className="space-y-3">
          {filtered.map((task) => {
            const isAssignee = task.assignedToId === currentUserId;
            return (
              <div key={task._id} className="rounded-2xl border border-stone-100 bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <p className="font-bold text-stone-900">{task.title}</p>
                      <StatusBadge status={task.status} size="sm" />
                      <span className={`text-xs font-semibold ${PRIORITY_COLORS[task.priority]}`}>● {task.priority}</span>
                    </div>
                    {task.description && <p className="text-sm text-stone-500 line-clamp-1">{task.description}</p>}
                    <div className="mt-2 flex flex-wrap gap-4 text-xs text-stone-400">
                      {task.assignedToName && <span>Assigned to: <span className="font-semibold text-stone-600">{task.assignedToName}</span></span>}
                      {task.dueDate && <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />Due {new Date(task.dueDate).toLocaleDateString()}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {/* Volunteer can update own task status */}
                    {isAssignee && task.status === "PENDING" && (
                      <button onClick={() => updateStatus(task._id, "IN_PROGRESS")} className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100">
                        Start
                      </button>
                    )}
                    {isAssignee && task.status === "IN_PROGRESS" && (
                      <button onClick={() => updateStatus(task._id, "COMPLETED")} className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100">
                        Complete
                      </button>
                    )}
                    <Link href={`/dashboard/tasks/${task._id}`} className="grid h-8 w-8 place-items-center rounded-lg text-stone-400 hover:bg-stone-100">
                      <Edit className="h-4 w-4" />
                    </Link>
                    {can(role, "tasks.delete") && (
                      <button onClick={() => setDeleteId(task._id)} className="grid h-8 w-8 place-items-center rounded-lg text-stone-400 hover:bg-red-50 hover:text-red-600">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
