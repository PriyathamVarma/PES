"use client";

import { useState } from "react";
import { ChevronDown, Mail, Phone, User } from "lucide-react";
import StatusBadge from "@/shared/components/dashboard/StatusBadge";
import EmptyState from "@/shared/components/dashboard/EmptyState";
import { can, type UserRole } from "@/lib/rbac";
import toast from "react-hot-toast";

interface Contact {
  _id: string; name: string; email: string; phone?: string; subject: string; message: string;
  status: string; internalNote?: string; assigneeId?: string; createdAt: string;
}

interface TeamUser { _id: string; name: string; email: string; }

interface Props { contacts: Contact[]; users: TeamUser[]; role: UserRole; }

export default function ContactsClient({ contacts: initial, users, role }: Props) {
  const [contacts, setContacts]   = useState(initial);
  const [search, setSearch]       = useState("");
  const [filter, setFilter]       = useState("ALL");
  const [expanded, setExpanded]   = useState<string | null>(null);
  const [note, setNote]           = useState("");
  const [saving, setSaving]       = useState(false);
  const [assigning, setAssigning] = useState(false);

  const filtered = contacts.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.subject.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filter === "ALL" || c.status === filter;
    return matchSearch && matchStatus;
  });

  async function updateStatus(id: string, status: string) {
    try {
      const res = await fetch(`/api/v1/contacts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error();
      setContacts((prev) => prev.map((c) => (c._id === id ? { ...c, status } : c)));
      toast.success("Status updated");
    } catch {
      toast.error("Failed to update status");
    }
  }

  async function saveNote(id: string) {
    setSaving(true);
    try {
      const res = await fetch(`/api/v1/contacts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ internalNote: note }),
      });
      if (!res.ok) throw new Error();
      setContacts((prev) => prev.map((c) => (c._id === id ? { ...c, internalNote: note } : c)));
      toast.success("Note saved");
    } catch {
      toast.error("Failed to save note");
    } finally {
      setSaving(false);
    }
  }

  async function assignTo(id: string, assigneeId: string) {
    setAssigning(true);
    try {
      const res = await fetch(`/api/v1/contacts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          assigneeId: assigneeId || null,
          status: assigneeId ? "IN_PROGRESS" : undefined,
        }),
      });
      if (!res.ok) throw new Error();
      setContacts((prev) =>
        prev.map((c) =>
          c._id === id
            ? { ...c, assigneeId: assigneeId || undefined, status: assigneeId ? "IN_PROGRESS" : c.status }
            : c
        )
      );
      toast.success(assigneeId ? "Assigned successfully" : "Assignment removed");
    } catch {
      toast.error("Failed to assign");
    } finally {
      setAssigning(false);
    }
  }

  function getUserName(assigneeId?: string) {
    if (!assigneeId) return null;
    return users.find((u) => u._id === assigneeId)?.name ?? null;
  }

  return (
    <>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search queries…"
          className="w-full rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm shadow-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 sm:w-72"
        />
        <div className="flex gap-2 flex-wrap">
          {["ALL", "OPEN", "IN_PROGRESS", "RESOLVED"].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                filter === s
                  ? "bg-emerald-700 text-white"
                  : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-50"
              }`}
            >
              {s === "ALL" ? "All" : s === "IN_PROGRESS" ? "In Progress" : s.charAt(0) + s.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No queries found" description="Contact form submissions will appear here." />
      ) : (
        <div className="space-y-3">
          {filtered.map((c) => {
            const assigneeName = getUserName(c.assigneeId);
            return (
              <div key={c._id} className="rounded-2xl border border-stone-100 bg-white shadow-sm overflow-hidden">
                {/* ── Collapsed row ── */}
                <div
                  className="flex items-start justify-between gap-4 p-5 cursor-pointer"
                  onClick={() => {
                    setExpanded(expanded === c._id ? null : c._id);
                    setNote(c.internalNote || "");
                  }}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <p className="font-semibold text-stone-900">{c.name}</p>
                      <StatusBadge status={c.status} size="sm" />
                      {assigneeName && (
                        <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                          <User className="h-3 w-3" />
                          {assigneeName}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-stone-600">{c.subject}</p>
                    <div className="mt-1 flex gap-4 text-xs text-stone-400">
                      <span className="flex items-center gap-1"><Mail className="h-3 w-3" />{c.email}</span>
                      {c.phone && <span className="flex items-center gap-1"><Phone className="h-3 w-3" />{c.phone}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <time className="text-xs text-stone-400">{new Date(c.createdAt).toLocaleDateString()}</time>
                    <ChevronDown className={`h-4 w-4 text-stone-400 transition ${expanded === c._id ? "rotate-180" : ""}`} />
                  </div>
                </div>

                {/* ── Expanded panel ── */}
                {expanded === c._id && (
                  <div className="border-t border-stone-100 px-5 pb-5 pt-4 space-y-4">
                    {/* Message body */}
                    <div className="rounded-xl bg-stone-50 p-4 text-sm text-stone-700 whitespace-pre-wrap leading-relaxed">
                      {c.message}
                    </div>

                    {can(role, "contacts.manage") && (
                      <>
                        {/* Status + Assign row */}
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                          {/* Status buttons */}
                          <div className="flex gap-2 flex-wrap">
                            {["OPEN", "IN_PROGRESS", "RESOLVED"].map((s) => (
                              <button
                                key={s}
                                onClick={() => updateStatus(c._id, s)}
                                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition border ${
                                  c.status === s
                                    ? "bg-emerald-700 text-white border-emerald-700"
                                    : "bg-white text-stone-600 border-stone-200 hover:bg-stone-50"
                                }`}
                              >
                                {s === "IN_PROGRESS" ? "In Progress" : s.charAt(0) + s.slice(1).toLowerCase()}
                              </button>
                            ))}
                          </div>

                          {/* Assign To dropdown */}
                          <div className="flex items-center gap-2">
                            <label className="text-xs font-semibold text-stone-500 whitespace-nowrap">
                              Assign to:
                            </label>
                            <select
                              defaultValue={c.assigneeId ?? ""}
                              onChange={(e) => assignTo(c._id, e.target.value)}
                              disabled={assigning}
                              onClick={(e) => e.stopPropagation()}
                              className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-700 shadow-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 disabled:opacity-60"
                            >
                              <option value="">— Unassigned —</option>
                              {users.map((u) => (
                                <option key={u._id} value={u._id}>
                                  {u.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Internal note */}
                        <div className="space-y-2">
                          <label className="text-xs font-semibold text-stone-500">
                            Internal Note <span className="font-normal">(not visible to sender)</span>
                          </label>
                          <textarea
                            defaultValue={c.internalNote || ""}
                            onChange={(e) => setNote(e.target.value)}
                            rows={2}
                            className="field text-xs resize-none"
                            placeholder="Add a note for your team…"
                            onClick={(e) => e.stopPropagation()}
                          />
                          <button
                            onClick={(e) => { e.stopPropagation(); saveNote(c._id); }}
                            disabled={saving}
                            className="rounded-lg bg-stone-700 px-4 py-1.5 text-xs font-semibold text-white hover:bg-stone-800 disabled:opacity-60"
                          >
                            {saving ? "Saving…" : "Save Note"}
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
