"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Edit, Eye, Home, Trash2 } from "lucide-react";
import StatusBadge from "@/shared/components/dashboard/StatusBadge";
import ConfirmDialog from "@/shared/components/dashboard/ConfirmDialog";
import EmptyState from "@/shared/components/dashboard/EmptyState";
import { can, type UserRole } from "@/lib/rbac";
import toast from "react-hot-toast";

interface Project {
  _id: string;
  title: string;
  slug: string;
  shortDesc: string;
  location?: string;
  category?: string;
  status: string;
  published: boolean;
  displayOnHomepage: boolean;
  featuredImage?: string;
  createdAt: string;
}

interface Props {
  projects: Project[];
  role: UserRole;
}

export default function ProjectsClient({ projects: initial, role }: Props) {
  const router = useRouter();
  const [projects, setProjects] = useState(initial);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = projects.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || (p.location || "").toLowerCase().includes(search.toLowerCase());
    const matchStatus = filter === "ALL" || p.status === filter;
    return matchSearch && matchStatus;
  });

  async function handleDelete() {
    if (!deleteId) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/v1/projects/${deleteId}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setProjects((prev) => prev.filter((p) => p._id !== deleteId));
      toast.success("Project deleted");
    } catch {
      toast.error("Failed to delete project");
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  }

  async function togglePublish(id: string, published: boolean) {
    try {
      const res = await fetch(`/api/v1/projects/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: !published, status: !published ? "ACTIVE" : "DRAFT" }),
      });
      if (!res.ok) throw new Error();
      setProjects((prev) =>
        prev.map((p) => (p._id === id ? { ...p, published: !published, status: !published ? "ACTIVE" : "DRAFT" } : p))
      );
      toast.success(!published ? "Project published" : "Project unpublished");
      router.refresh();
    } catch {
      toast.error("Failed to update project");
    }
  }

  async function toggleHomepage(id: string, current: boolean) {
    try {
      const res = await fetch(`/api/v1/projects/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ displayOnHomepage: !current }),
      });
      if (!res.ok) throw new Error();
      setProjects((prev) =>
        prev.map((p) => (p._id === id ? { ...p, displayOnHomepage: !current } : p))
      );
      toast.success(!current ? "Added to homepage" : "Removed from homepage");
    } catch {
      toast.error("Failed to update project");
    }
  }

  return (
    <>
      <ConfirmDialog
        isOpen={!!deleteId}
        title="Delete Project"
        message="This action cannot be undone. The project will be permanently removed."
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
        loading={deleting}
      />

      {/* Filters */}
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search projects…"
          className="w-full rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm shadow-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 sm:w-72"
        />
        <div className="flex gap-2">
          {["ALL", "DRAFT", "ACTIVE", "COMPLETED", "ARCHIVED"].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                filter === s ? "bg-emerald-700 text-white" : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-50"
              }`}
            >
              {s === "ALL" ? "All" : s.charAt(0) + s.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No projects found"
          description="Create your first project to get started."
          action={
            can(role, "projects.create") ? (
              <Link
                href="/dashboard/projects/new"
                className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-800"
              >
                Create Project
              </Link>
            ) : undefined
          }
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-stone-100 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-stone-100 bg-stone-50 text-left text-xs font-semibold uppercase tracking-wide text-stone-500">
                  <th className="px-5 py-3.5">Project</th>
                  <th className="px-4 py-3.5">Location</th>
                  <th className="px-4 py-3.5">Category</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Published</th>
                  <th className="px-4 py-3.5">Homepage</th>
                  <th className="px-4 py-3.5">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-50">
                {filtered.map((p) => (
                  <tr key={p._id} className="hover:bg-stone-50/50 transition">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {p.featuredImage && (
                          <img src={p.featuredImage} alt="" className="h-10 w-10 rounded-lg object-cover" />
                        )}
                        <div>
                          <p className="font-semibold text-stone-900">{p.title}</p>
                          <p className="text-xs text-stone-400 line-clamp-1">{p.shortDesc}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-stone-600">{p.location || "—"}</td>
                    <td className="px-4 py-4 text-stone-600">{p.category || "—"}</td>
                    <td className="px-4 py-4"><StatusBadge status={p.status} size="sm" /></td>
                    <td className="px-4 py-4">
                      {can(role, "projects.publish") && (
                        <button
                          onClick={() => togglePublish(p._id, p.published)}
                          className={`relative inline-flex h-5 w-9 items-center rounded-full transition ${p.published ? "bg-emerald-600" : "bg-stone-200"}`}
                        >
                          <span className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition ${p.published ? "translate-x-4" : "translate-x-1"}`} />
                        </button>
                      )}
                      {!can(role, "projects.publish") && (
                        <span className={p.published ? "text-xs font-semibold text-emerald-600" : "text-xs text-stone-400"}>
                          {p.published ? "Live" : "Hidden"}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      {can(role, "projects.publish") ? (
                        <button
                          onClick={() => toggleHomepage(p._id, p.displayOnHomepage)}
                          title={p.displayOnHomepage ? "Remove from homepage" : "Add to homepage"}
                          className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                            p.displayOnHomepage
                              ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                              : "bg-stone-100 text-stone-400 hover:bg-stone-200"
                          }`}
                        >
                          <Home className="h-3.5 w-3.5" />
                          {p.displayOnHomepage ? "Yes" : "No"}
                        </button>
                      ) : (
                        <span className={p.displayOnHomepage ? "text-xs font-semibold text-emerald-600" : "text-xs text-stone-400"}>
                          {p.displayOnHomepage ? "Yes" : "No"}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1">
                        {p.published && (
                          <a
                            href={`/projects/${p.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            className="grid h-8 w-8 place-items-center rounded-lg text-stone-400 hover:bg-stone-100 hover:text-stone-600"
                          >
                            <Eye className="h-4 w-4" />
                          </a>
                        )}
                        {can(role, "projects.edit") && (
                          <Link
                            href={`/dashboard/projects/${p._id}/edit`}
                            className="grid h-8 w-8 place-items-center rounded-lg text-stone-400 hover:bg-stone-100 hover:text-stone-600"
                          >
                            <Edit className="h-4 w-4" />
                          </Link>
                        )}
                        {can(role, "projects.delete") && (
                          <button
                            onClick={() => setDeleteId(p._id)}
                            className="grid h-8 w-8 place-items-center rounded-lg text-stone-400 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="border-t border-stone-100 px-5 py-3 text-xs text-stone-400">
            {filtered.length} project{filtered.length !== 1 ? "s" : ""}
          </div>
        </div>
      )}
    </>
  );
}
