"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const schema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  assignedToId: z.string().optional(),
  projectId: z.string().optional(),
  dueDate: z.string().optional(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]),
  instructions: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface Props {
  volunteers: { _id: string; name: string; email: string }[];
  projects: { _id: string; title: string }[];
  task?: { _id: string; title: string; description?: string; assignedToId?: string; projectId?: string; dueDate?: string; priority: string; instructions?: string };
}

export default function TaskForm({ volunteers, projects, task }: Props) {
  const router = useRouter();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: task?.title || "",
      description: task?.description || "",
      assignedToId: task?.assignedToId || "",
      projectId: task?.projectId || "",
      dueDate: task?.dueDate ? task.dueDate.split("T")[0] : "",
      priority: (task?.priority as FormData["priority"]) || "MEDIUM",
      instructions: task?.instructions || "",
    },
  });

  async function onSubmit(data: FormData) {
    // find volunteer name
    const volunteer = volunteers.find((v) => v._id === data.assignedToId);
    const payload = {
      ...data,
      assignedToName: volunteer?.name,
      assignedToId: data.assignedToId || undefined,
      projectId: data.projectId || undefined,
    };

    const url = task ? `/api/v1/tasks/${task._id}` : "/api/v1/tasks";
    const method = task ? "PUT" : "POST";
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const json = await res.json();
    if (!res.ok) { toast.error(json.error || "Failed to save task"); return; }
    toast.success(task ? "Task updated" : "Task created");
    router.push("/dashboard/tasks");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-xl space-y-6">
      <div className="rounded-2xl border border-stone-100 bg-white p-6 shadow-sm space-y-5">
        <h2 className="text-base font-bold text-stone-800">Task Details</h2>
        <div>
          <label className="label">Title</label>
          <input {...register("title")} className="field" placeholder="Task title" />
          {errors.title && <p className="err">{errors.title.message}</p>}
        </div>
        <div>
          <label className="label">Description</label>
          <textarea {...register("description")} rows={3} className="field resize-none" placeholder="Brief description…" />
        </div>
        <div>
          <label className="label">Instructions</label>
          <textarea {...register("instructions")} rows={4} className="field resize-y" placeholder="Detailed instructions for the volunteer…" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Assign To</label>
            <select {...register("assignedToId")} className="field">
              <option value="">Unassigned</option>
              {volunteers.map((v) => <option key={v._id} value={v._id}>{v.name}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Project (optional)</label>
            <select {...register("projectId")} className="field">
              <option value="">No project</option>
              {projects.map((p) => <option key={p._id} value={p._id}>{p.title}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Priority</label>
            <select {...register("priority")} className="field">
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="URGENT">Urgent</option>
            </select>
          </div>
          <div>
            <label className="label">Due Date</label>
            <input {...register("dueDate")} type="date" className="field" />
          </div>
        </div>
      </div>
      <div className="flex gap-3">
        <button type="submit" disabled={isSubmitting} className="flex items-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-60">
          {isSubmitting && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />}
          {isSubmitting ? "Saving…" : task ? "Update Task" : "Create Task"}
        </button>
        <a href="/dashboard/tasks" className="rounded-xl border border-stone-200 bg-white px-6 py-3 text-sm font-semibold text-stone-700 hover:bg-stone-50">Cancel</a>
      </div>
    </form>
  );
}
