"use client";

import { useState } from "react";
import { Shield, UserCheck, UserX } from "lucide-react";
import EmptyState from "@/shared/components/dashboard/EmptyState";
import { can, ROLE_LABELS, ROLE_COLORS, type UserRole } from "@/lib/rbac";
import toast from "react-hot-toast";

interface User {
  _id: string; name: string; email: string; phone?: string;
  role: UserRole; isActive: boolean; createdAt: string;
}

interface Props { users: User[]; role: UserRole; }

export default function UsersClient({ users: initial, role }: Props) {
  const [users, setUsers] = useState(initial);
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("ALL");

  const filtered = users.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = filterRole === "ALL" || u.role === filterRole;
    return matchSearch && matchRole;
  });

  async function updateUser(id: string, patch: Partial<{ role: UserRole; isActive: boolean }>) {
    try {
      const res = await fetch(`/api/v1/users/${id}`, {
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error || "Failed to update"); return; }
      setUsers((prev) => prev.map((u) => u._id === id ? { ...u, ...patch } : u));
      toast.success("User updated");
    } catch { toast.error("Failed to update user"); }
  }

  const canManage = can(role, "users.manage");

  return (
    <>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users…" className="w-full rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm shadow-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 sm:w-72" />
        <div className="flex gap-2">
          {["ALL", "SUPER_ADMIN", "ADMIN", "VOLUNTEER"].map((r) => (
            <button key={r} onClick={() => setFilterRole(r)} className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${filterRole === r ? "bg-emerald-700 text-white" : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-50"}`}>
              {r === "ALL" ? "All" : ROLE_LABELS[r as UserRole]}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No users found" description="Users who register will appear here." />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-stone-100 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-stone-100 bg-stone-50 text-left text-xs font-semibold uppercase tracking-wide text-stone-500">
                  <th className="px-5 py-3.5">User</th>
                  <th className="px-4 py-3.5">Role</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Joined</th>
                  {canManage && <th className="px-4 py-3.5">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-50">
                {filtered.map((u) => (
                  <tr key={u._id} className="hover:bg-stone-50/50 transition">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700">
                          {u.name.charAt(0).toUpperCase()}
                        </span>
                        <div>
                          <p className="font-semibold text-stone-900">{u.name}</p>
                          <p className="text-xs text-stone-400">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      {canManage && u.role !== "SUPER_ADMIN" ? (
                        <select
                          value={u.role}
                          onChange={(e) => updateUser(u._id, { role: e.target.value as UserRole })}
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold border-0 outline-none cursor-pointer ${ROLE_COLORS[u.role]}`}
                        >
                          <option value="VOLUNTEER">Volunteer</option>
                          <option value="ADMIN">Admin</option>
                          {role === "SUPER_ADMIN" && <option value="SUPER_ADMIN">Super Admin</option>}
                        </select>
                      ) : (
                        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${ROLE_COLORS[u.role]}`}>
                          {ROLE_LABELS[u.role]}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${u.isActive ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${u.isActive ? "bg-emerald-500" : "bg-red-500"}`} />
                        {u.isActive ? "Active" : "Disabled"}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-stone-400 text-xs">{new Date(u.createdAt).toLocaleDateString()}</td>
                    {canManage && (
                      <td className="px-4 py-4">
                        {u.role !== "SUPER_ADMIN" && (
                          <button
                            onClick={() => updateUser(u._id, { isActive: !u.isActive })}
                            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${u.isActive ? "bg-red-50 text-red-600 hover:bg-red-100" : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"}`}
                          >
                            {u.isActive ? <><UserX className="h-3.5 w-3.5" />Disable</> : <><UserCheck className="h-3.5 w-3.5" />Enable</>}
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="border-t border-stone-100 px-5 py-3 text-xs text-stone-400">{filtered.length} user{filtered.length !== 1 ? "s" : ""}</div>
        </div>
      )}
    </>
  );
}
