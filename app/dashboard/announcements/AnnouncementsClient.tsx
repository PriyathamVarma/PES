"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, BellOff, Pencil, Trash2 } from "lucide-react";
import EmptyState from "@/shared/components/dashboard/EmptyState";
import toast from "react-hot-toast";

interface Item {
  _id: string; title: string; showInMarquee: boolean;
  isActive: boolean; order: number; createdAt: string;
}

interface Props { items: Item[]; }

export default function AnnouncementsClient({ items: initial }: Props) {
  const [items, setItems] = useState(initial);

  async function toggleField(id: string, field: "isActive" | "showInMarquee", current: boolean) {
    const res = await fetch(`/api/v1/announcements/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: !current }),
    });
    if (!res.ok) { toast.error("Failed to update"); return; }
    setItems((prev) => prev.map((i) => i._id === id ? { ...i, [field]: !current } : i));
    toast.success("Updated");
  }

  async function deleteItem(id: string) {
    if (!confirm("Delete this notification?")) return;
    const res = await fetch(`/api/v1/announcements/${id}`, { method: "DELETE" });
    if (!res.ok) { toast.error("Failed to delete"); return; }
    setItems((prev) => prev.filter((i) => i._id !== id));
    toast.success("Deleted");
  }

  if (items.length === 0) {
    return (
      <EmptyState
        title="No notifications yet"
        description="Create your first notification to display on the public site."
      />
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item._id}
          className={`flex items-start gap-4 rounded-2xl border bg-white p-4 shadow-sm transition ${
            item.isActive ? "border-stone-100" : "border-stone-100 opacity-50"
          }`}
        >
          {/* Order badge */}
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-stone-100 text-xs font-bold text-stone-500">
            {item.order || "—"}
          </span>

          <div className="flex-1 min-w-0">
            <p className="font-semibold text-stone-900 line-clamp-2">{item.title}</p>
            <div className="mt-1 flex items-center gap-3 text-xs text-stone-400">
              <time>{new Date(item.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</time>
              {item.showInMarquee && (
                <span className="flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-blue-600 font-semibold">
                  <Bell className="h-3 w-3" />
                  Marquee
                </span>
              )}
              {!item.isActive && (
                <span className="rounded-full bg-stone-100 px-2 py-0.5 text-stone-500 font-semibold">
                  Inactive
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-1">
            <button
              onClick={() => toggleField(item._id, "showInMarquee", item.showInMarquee)}
              title={item.showInMarquee ? "Remove from marquee" : "Add to marquee"}
              className={`rounded-lg p-2 text-xs transition ${
                item.showInMarquee
                  ? "bg-blue-50 text-blue-600 hover:bg-blue-100"
                  : "bg-stone-50 text-stone-400 hover:bg-stone-100"
              }`}
            >
              {item.showInMarquee ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />}
            </button>
            <button
              onClick={() => toggleField(item._id, "isActive", item.isActive)}
              title={item.isActive ? "Deactivate" : "Activate"}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                item.isActive
                  ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                  : "bg-stone-100 text-stone-500 hover:bg-stone-200"
              }`}
            >
              {item.isActive ? "Active" : "Inactive"}
            </button>
            <Link
              href={`/dashboard/announcements/${item._id}/edit`}
              className="rounded-lg p-2 text-stone-500 hover:bg-stone-100"
            >
              <Pencil className="h-4 w-4" />
            </Link>
            <button
              onClick={() => deleteItem(item._id)}
              className="rounded-lg p-2 text-red-400 hover:bg-red-50"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
