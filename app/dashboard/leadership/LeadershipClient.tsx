"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Edit2, Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import ImageUpload from "@/shared/components/dashboard/ImageUpload";
import type { LeadershipType } from "./page";

export default function LeadershipClient({ initialMembers }: { initialMembers: LeadershipType[] }) {
  const router = useRouter();
  const [members, setMembers] = useState(initialMembers);
  const [editing, setEditing] = useState<LeadershipType | null>(null);
  const [open, setOpen] = useState(false);

  async function remove(member: LeadershipType) {
    if (!window.confirm(`Delete ${member.title}?`)) return;
    await fetch(`/api/v1/leadership/${member._id}`, { method: "DELETE" });
    setMembers((all) => all.filter((item) => item._id !== member._id)); router.refresh();
  }
  async function toggle(member: LeadershipType) {
    await fetch(`/api/v1/leadership/${member._id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ isActive: !member.isActive }) });
    setMembers((all) => all.map((item) => item._id === member._id ? { ...item, isActive: !item.isActive } : item));
  }
  return <div className="p-5 sm:p-7"><div className="mx-auto max-w-6xl">
    <div className="mb-6 flex items-center justify-between"><div><h1 className="text-2xl font-bold text-stone-900">Leadership Team</h1><p className="mt-1 text-sm text-stone-500">Upload and manage the team members shown on the About page.</p></div><button onClick={() => { setEditing(null); setOpen(true); }} className="inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-4 py-2.5 text-sm font-bold text-white"><Plus className="h-4 w-4" /> Add member</button></div>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{members.map((member) => <div key={member._id} className={`overflow-hidden rounded-2xl border bg-white shadow-sm ${member.isActive ? "border-stone-200" : "border-stone-200 opacity-60"}`}><div className="relative h-48 bg-stone-100"><Image src={member.image} alt={member.title} fill className="object-cover" unoptimized /></div><div className="p-4"><h3 className="font-serif text-lg font-bold text-stone-900">{member.title}</h3><p className="text-sm font-semibold text-stone-500">{member.role}</p>{member.description && <p className="mt-2 line-clamp-2 text-xs text-stone-500">{member.description}</p>}<div className="mt-4 flex items-center gap-3 border-t pt-3"><button onClick={() => { setEditing(member); setOpen(true); }} className="inline-flex items-center gap-1 text-xs font-semibold text-stone-600"><Edit2 className="h-3.5 w-3.5" /> Edit</button><button onClick={() => toggle(member)} className="ml-auto text-stone-500">{member.isActive ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button><button onClick={() => remove(member)} className="text-red-500"><Trash2 className="h-4 w-4" /></button></div></div></div>)}</div>
    {members.length === 0 && <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center text-stone-500">No team members yet. Add the first one above.</div>}
    {open && <MemberModal member={editing} close={() => setOpen(false)} saved={() => { setOpen(false); router.refresh(); }} />}
  </div></div>;
}

function MemberModal({ member, close, saved }: { member: LeadershipType | null; close: () => void; saved: () => void }) {
  const [form, setForm] = useState({ title: member?.title ?? "", role: member?.role ?? "", description: member?.description ?? "", image: member?.image ?? "", displayOrder: member?.displayOrder ?? 0, isActive: member?.isActive ?? true });
  const [loading, setLoading] = useState(false); const [error, setError] = useState("");
  const set = (key: keyof typeof form, value: string | number | boolean) => setForm((current) => ({ ...current, [key]: value }));
  async function submit(event: React.FormEvent) { event.preventDefault(); setLoading(true); setError(""); try { const response = await fetch(member ? `/api/v1/leadership/${member._id}` : "/api/v1/leadership", { method: member ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) }); const data = await response.json(); if (!response.ok) throw new Error(data.error ?? "Unable to save member"); saved(); } catch (e) { setError(e instanceof Error ? e.message : "Unable to save member"); } finally { setLoading(false); } }
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"><form onSubmit={submit} className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"><div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-bold">{member ? "Edit team member" : "Add team member"}</h2><button type="button" onClick={close} className="text-xl text-stone-400">×</button></div><div className="space-y-4"><ImageUpload value={form.image} onChange={(url) => set("image", url)} label="Member image *" folder="team-members" /><label className="block text-sm font-semibold text-stone-700">Name / title *<input required value={form.title} onChange={(e) => set("title", e.target.value)} className="field mt-1" /></label><label className="block text-sm font-semibold text-stone-700">Role / subtitle<input value={form.role} onChange={(e) => set("role", e.target.value)} className="field mt-1" /></label><label className="block text-sm font-semibold text-stone-700">Description<textarea value={form.description} onChange={(e) => set("description", e.target.value)} rows={3} className="field mt-1 resize-none" /></label><div className="grid grid-cols-2 gap-4"><label className="block text-sm font-semibold text-stone-700">Display order<input type="number" min={0} value={form.displayOrder} onChange={(e) => set("displayOrder", Number(e.target.value))} className="field mt-1" /></label><label className="flex items-end gap-2 pb-3 text-sm font-semibold text-stone-700"><input type="checkbox" checked={form.isActive} onChange={(e) => set("isActive", e.target.checked)} className="h-4 w-4 accent-emerald-700" /> Visible</label></div>{error && <p className="text-sm text-red-600">{error}</p>}<div className="flex justify-end gap-3 pt-2"><button type="button" onClick={close} className="rounded-xl px-4 py-2 text-sm font-semibold text-stone-600">Cancel</button><button disabled={loading || !form.image} className="rounded-xl bg-emerald-800 px-5 py-2 text-sm font-bold text-white disabled:opacity-50">{loading ? "Saving…" : member ? "Save changes" : "Add member"}</button></div></div></form></div>;
}
