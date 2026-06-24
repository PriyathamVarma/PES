"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, MessageSquare, Send } from "lucide-react";
import StatusBadge from "@/shared/components/dashboard/StatusBadge";
import { can, type UserRole } from "@/lib/rbac";
import toast from "react-hot-toast";

interface Comment { _id: string; userId: string; userName: string; content: string; createdAt: string; }
interface Task {
  _id: string; title: string; description?: string; instructions?: string;
  assignedToName?: string; assignedToId?: string; priority: string; status: string;
  dueDate?: string; createdAt: string; comments: Comment[];
}

interface Props { task: Task; role: UserRole; currentUserId: string; currentUserName: string; }

const STATUS_TRANSITIONS: Record<string, string[]> = {
  PENDING: ["IN_PROGRESS"],
  IN_PROGRESS: ["COMPLETED"],
  COMPLETED: [],
  REJECTED: [],
};

export default function TaskDetailClient({ task: initial, role, currentUserId, currentUserName }: Props) {
  const router = useRouter();
  const [task, setTask] = useState(initial);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const isAssignee = task.assignedToId === currentUserId;
  const isAdmin = can(role, "tasks.create");
  const canTransition = isAssignee && STATUS_TRANSITIONS[task.status]?.length > 0;

  async function updateStatus(status: string) {
    setUpdatingStatus(true);
    try {
      const res = await fetch(`/api/v1/tasks/${task._id}`, {
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setTask((prev) => ({ ...prev, status }));
      toast.success("Status updated");
      router.refresh();
    } catch { toast.error("Failed to update status"); }
    finally { setUpdatingStatus(false); }
  }

  async function addComment() {
    if (!comment.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/v1/tasks/${task._id}`, {
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ comment }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      const newComment = data.task.comments[data.task.comments.length - 1];
      setTask((prev) => ({
        ...prev,
        comments: [...prev.comments, { ...newComment, _id: String(newComment._id), userId: String(newComment.userId), createdAt: new Date(newComment.createdAt).toISOString() }],
      }));
      setComment("");
      toast.success("Comment added");
    } catch { toast.error("Failed to add comment"); }
    finally { setSubmitting(false); }
  }

  const nextStatuses = STATUS_TRANSITIONS[task.status] || [];

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Task info card */}
      <div className="rounded-2xl border border-stone-100 bg-white p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={task.status} />
          <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-600">{task.priority} Priority</span>
        </div>
        <h2 className="text-xl font-bold text-stone-900">{task.title}</h2>
        {task.description && <p className="text-stone-600">{task.description}</p>}
        <div className="flex flex-wrap gap-6 text-sm text-stone-500 pt-1">
          {task.assignedToName && <span>Assigned to: <strong className="text-stone-700">{task.assignedToName}</strong></span>}
          {task.dueDate && <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" />Due {new Date(task.dueDate).toLocaleDateString()}</span>}
        </div>
        {task.instructions && (
          <div className="rounded-xl bg-stone-50 p-4 text-sm text-stone-700">
            <p className="font-semibold mb-1">Instructions</p>
            <p className="whitespace-pre-wrap">{task.instructions}</p>
          </div>
        )}

        {/* Status transitions for volunteer */}
        {canTransition && (
          <div className="flex gap-3 pt-2">
            {nextStatuses.map((s) => (
              <button key={s} onClick={() => updateStatus(s)} disabled={updatingStatus} className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-60">
                {updatingStatus ? "Updating…" : s === "IN_PROGRESS" ? "Start Task" : "Mark Complete"}
              </button>
            ))}
          </div>
        )}

        {/* Admin can reject */}
        {isAdmin && task.status === "IN_PROGRESS" && (
          <div className="flex gap-3 pt-2">
            <button onClick={() => updateStatus("COMPLETED")} disabled={updatingStatus} className="rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-60">
              Mark Complete
            </button>
            <button onClick={() => updateStatus("REJECTED")} disabled={updatingStatus} className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-60">
              Reject
            </button>
          </div>
        )}
      </div>

      {/* Comments */}
      <div className="rounded-2xl border border-stone-100 bg-white p-6 shadow-sm space-y-4">
        <h3 className="font-bold text-stone-800 flex items-center gap-2">
          <MessageSquare className="h-4 w-4" />
          Comments ({task.comments.length})
        </h3>
        {task.comments.length === 0 && <p className="text-sm text-stone-400">No comments yet.</p>}
        <div className="space-y-3">
          {task.comments.map((c) => (
            <div key={c._id} className={`rounded-xl p-3.5 ${c.userId === currentUserId ? "bg-emerald-50 ml-6" : "bg-stone-50"}`}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold text-stone-700">{c.userName}</span>
                <span className="text-xs text-stone-400">{new Date(c.createdAt).toLocaleString()}</span>
              </div>
              <p className="text-sm text-stone-600">{c.content}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-2 pt-2">
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={2}
            className="field flex-1 resize-none text-sm"
            placeholder="Add a comment…"
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); addComment(); } }}
          />
          <button onClick={addComment} disabled={submitting || !comment.trim()} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-700 text-white hover:bg-emerald-800 disabled:opacity-60 self-end">
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
