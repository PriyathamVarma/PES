"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Edit, Eye, Star, Trash2 } from "lucide-react";
import StatusBadge from "@/shared/components/dashboard/StatusBadge";
import ConfirmDialog from "@/shared/components/dashboard/ConfirmDialog";
import EmptyState from "@/shared/components/dashboard/EmptyState";
import { can, type UserRole } from "@/lib/rbac";
import toast from "react-hot-toast";

interface Blog {
  _id: string;
  title: string;
  slug: string;
  authorName: string;
  category?: string;
  status: string;
  featured: boolean;
  coverImage?: string;
  createdAt: string;
  publishedAt?: string;
}

interface Props { blogs: Blog[]; role: UserRole; }

export default function BlogsClient({ blogs: initial, role }: Props) {
  const router = useRouter();
  const [blogs, setBlogs] = useState(initial);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = blogs.filter((b) => {
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase()) || b.authorName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filter === "ALL" || b.status === filter;
    return matchSearch && matchStatus;
  });

  async function handleDelete() {
    if (!deleteId) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/v1/blogs/${deleteId}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setBlogs((prev) => prev.filter((b) => b._id !== deleteId));
      toast.success("Blog deleted");
    } catch { toast.error("Failed to delete"); }
    finally { setDeleting(false); setDeleteId(null); }
  }

  async function toggleStatus(id: string, status: string) {
    const newStatus = status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    try {
      const res = await fetch(`/api/v1/blogs/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error();
      setBlogs((prev) => prev.map((b) => b._id === id ? { ...b, status: newStatus } : b));
      toast.success(newStatus === "PUBLISHED" ? "Blog published" : "Blog unpublished");
      router.refresh();
    } catch { toast.error("Failed to update"); }
  }

  return (
    <>
      <ConfirmDialog isOpen={!!deleteId} title="Delete Blog" message="This blog post will be permanently deleted." onConfirm={handleDelete} onCancel={() => setDeleteId(null)} loading={deleting} />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search blogs…" className="w-full rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm shadow-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 sm:w-72" />
        <div className="flex gap-2">
          {["ALL", "DRAFT", "PUBLISHED"].map((s) => (
            <button key={s} onClick={() => setFilter(s)} className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${filter === s ? "bg-emerald-700 text-white" : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-50"}`}>
              {s === "ALL" ? "All" : s.charAt(0) + s.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No blogs found" description="Write your first blog post." action={can(role, "blogs.create") ? <Link href="/dashboard/blogs/new" className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-800">Write Blog</Link> : undefined} />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-stone-100 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-stone-100 bg-stone-50 text-left text-xs font-semibold uppercase tracking-wide text-stone-500">
                  <th className="px-5 py-3.5">Title</th>
                  <th className="px-4 py-3.5">Author</th>
                  <th className="px-4 py-3.5">Category</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Featured</th>
                  <th className="px-4 py-3.5">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-50">
                {filtered.map((b) => (
                  <tr key={b._id} className="hover:bg-stone-50/50 transition">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {b.coverImage && <img src={b.coverImage} alt="" className="h-10 w-14 rounded-lg object-cover" />}
                        <p className="font-semibold text-stone-900 line-clamp-1">{b.title}</p>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-stone-600">{b.authorName}</td>
                    <td className="px-4 py-4 text-stone-600">{b.category || "—"}</td>
                    <td className="px-4 py-4">
                      {can(role, "blogs.publish") ? (
                        <button onClick={() => toggleStatus(b._id, b.status)}>
                          <StatusBadge status={b.status} size="sm" />
                        </button>
                      ) : <StatusBadge status={b.status} size="sm" />}
                    </td>
                    <td className="px-4 py-4">
                      {b.featured ? <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> : <Star className="h-4 w-4 text-stone-300" />}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1">
                        {b.status === "PUBLISHED" && (
                          <a href={`/blogs/${b.slug}`} target="_blank" rel="noreferrer" className="grid h-8 w-8 place-items-center rounded-lg text-stone-400 hover:bg-stone-100">
                            <Eye className="h-4 w-4" />
                          </a>
                        )}
                        {can(role, "blogs.edit") && (
                          <Link href={`/dashboard/blogs/${b._id}/edit`} className="grid h-8 w-8 place-items-center rounded-lg text-stone-400 hover:bg-stone-100">
                            <Edit className="h-4 w-4" />
                          </Link>
                        )}
                        {can(role, "blogs.delete") && (
                          <button onClick={() => setDeleteId(b._id)} className="grid h-8 w-8 place-items-center rounded-lg text-stone-400 hover:bg-red-50 hover:text-red-600">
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
          <div className="border-t border-stone-100 px-5 py-3 text-xs text-stone-400">{filtered.length} post{filtered.length !== 1 ? "s" : ""}</div>
        </div>
      )}
    </>
  );
}
