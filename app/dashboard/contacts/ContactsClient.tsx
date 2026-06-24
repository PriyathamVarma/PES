"use client";

import { useState } from "react";
import { ChevronDown, Mail, Phone, X } from "lucide-react";
import StatusBadge from "@/shared/components/dashboard/StatusBadge";
import EmptyState from "@/shared/components/dashboard/EmptyState";
import { can, type UserRole } from "@/lib/rbac";
import toast from "react-hot-toast";

interface Contact {
  _id: string; name: string; email: string; phone?: string; subject: string; message: string;
  status: string; internalNote?: string; createdAt: string;
}

interface Props { contacts: Contact[]; role: UserRole; }

export default function ContactsClient({ contacts: initial, role }: Props) {
  const [contacts, setContacts] = useState(initial);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);

  const filtered = contacts.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()) || c.subject.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filter === "ALL" || c.status === filter;
    return matchSearch && matchStatus;
  });

  async function updateStatus(id: string, status: string) {
    try {
      const res = await fetch(`/api/v1/contacts/${id}`, {
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error();
      setContacts((prev) => prev.map((c) => c._id === id ? { ...c, status } : c));
      toast.success("Status updated");
    } catch { toast.error("Failed to update"); }
  }

  async function saveNote(id: string) {
    setSaving(true);
    try {
      const res = await fetch(`/api/v1/contacts/${id}`, {
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ internalNote: note }),
      });
      if (!res.ok) throw new Error();
      setContacts((prev) => prev.map((c) => c._id === id ? { ...c, internalNote: note } : c));
      toast.success("Note saved");
    } catch { toast.error("Failed to save note"); }
    finally { setSaving(false); }
  }

  return (
    <>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search queries…" className="w-full rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm shadow-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 sm:w-72" />
        <div className="flex gap-2">
          {["ALL", "OPEN", "IN_PROGRESS", "RESOLVED"].map((s) => (
            <button key={s} onClick={() => setFilter(s)} className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${filter === s ? "bg-emerald-700 text-white" : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-50"}`}>
              {s === "ALL" ? "All" : s === "IN_PROGRESS" ? "In Progress" : s.charAt(0) + s.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No queries found" description="Contact form submissions will appear here." />
      ) : (
        <div className="space-y-3">
          {filtered.map((c) => (
            <div key={c._id} className="rounded-2xl border border-stone-100 bg-white shadow-sm overflow-hidden">
              <div className="flex items-start justify-between gap-4 p-5 cursor-pointer" onClick={() => setExpanded(expanded === c._id ? null : c._id)}>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <p className="font-semibold text-stone-900">{c.name}</p>
                    <StatusBadge status={c.status} size="sm" />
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
              {expanded === c._id && (
                <div className="border-t border-stone-100 px-5 pb-5 pt-4 space-y-4">
                  <div className="rounded-xl bg-stone-50 p-4 text-sm text-stone-700 whitespace-pre-wrap">{c.message}</div>
                  {can(role, "contacts.manage") && (
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex gap-2">
                        {["OPEN", "IN_PROGRESS", "RESOLVED"].map((s) => (
                          <button key={s} onClick={() => updateStatus(c._id, s)} className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition border ${c.status === s ? "bg-emerald-700 text-white border-emerald-700" : "bg-white text-stone-600 border-stone-200 hover:bg-stone-50"}`}>
                            {s === "IN_PROGRESS" ? "In Progress" : s.charAt(0) + s.slice(1).toLowerCase()}
                          </button>
                        ))}
                      </div>
                      <div className="flex-1 space-y-2">
                        <textarea
                          defaultValue={c.internalNote || ""}
                          onChange={(e) => setNote(e.target.value)}
                          rows={2}
                          className="field text-xs resize-none"
                          placeholder="Internal notes (not visible to sender)…"
                          onClick={(e) => e.stopPropagation()}
                        />
                        <button onClick={(e) => { e.stopPropagation(); saveNote(c._id); }} disabled={saving} className="rounded-lg bg-stone-700 px-4 py-1.5 text-xs font-semibold text-white hover:bg-stone-800 disabled:opacity-60">
                          {saving ? "Saving…" : "Save Note"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
