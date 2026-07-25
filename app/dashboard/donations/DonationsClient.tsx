"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  BadgeIndianRupee,
  CheckCircle2,
  ChevronDown,
  Clock,
  Edit2,
  Loader2,
  Mail,
  Phone,
  Plus,
  Search,
  Trash2,
  TrendingUp,
  X,
} from "lucide-react";
import DonationForm from "./DonationForm";
import type { DonationType } from "./page";

const STATUS_META = {
  PENDING:      { label: "Pending",      class: "bg-amber-100 text-amber-800" },
  VERIFIED:     { label: "Verified",     class: "bg-emerald-100 text-emerald-700" },
  RECEIPT_SENT: { label: "Receipt Sent", class: "bg-blue-100 text-blue-700" },
} as const;

interface Props {
  initialDonations: DonationType[];
  stats: { totalVerified: number; pending: number; thisMonthTotal: number; total: number };
}

export default function DonationsClient({ initialDonations, stats }: Props) {
  const router = useRouter();
  const [modal, setModal] = useState<{ donation?: DonationType } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DonationType | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return initialDonations.filter((d) => {
      const matchSearch =
        !search ||
        d.donorName.toLowerCase().includes(search.toLowerCase()) ||
        d.donorEmail.toLowerCase().includes(search.toLowerCase()) ||
        d.referenceNumber.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "all" || d.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [initialDonations, search, statusFilter]);

  function closeModal() { setModal(null); }

  function onSuccess() {
    closeModal();
    router.refresh();
  }

  async function updateStatus(id: string, status: string) {
    setBusy(id);
    try {
      await fetch(`/api/v1/donations/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      router.refresh();
    } finally {
      setBusy(null);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setBusy(`del-${deleteTarget._id}`);
    try {
      await fetch(`/api/v1/donations/${deleteTarget._id}`, { method: "DELETE" });
      setDeleteTarget(null);
      router.refresh();
    } finally {
      setBusy(null);
    }
  }

  const fmt = (n: number) =>
    "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 0 });

  return (
    <>
      {/* Stats strip */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Total Received",  value: fmt(stats.totalVerified), icon: BadgeIndianRupee, color: "text-emerald-700 bg-emerald-50" },
          { label: "This Month",      value: fmt(stats.thisMonthTotal), icon: TrendingUp,      color: "text-blue-700 bg-blue-50" },
          { label: "Pending Review",  value: String(stats.pending),     icon: Clock,           color: "text-amber-700 bg-amber-50" },
          { label: "Total Records",   value: String(stats.total),       icon: CheckCircle2,    color: "text-stone-700 bg-stone-100" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="flex items-center gap-3 rounded-xl border border-stone-100 bg-white p-4 shadow-sm">
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${color}`}>
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold text-stone-400">{label}</p>
              <p className="mt-0.5 text-lg font-bold leading-tight text-stone-900 tabular-nums">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, or reference…"
            className="input w-full pl-9"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input"
        >
          <option value="all">All Statuses</option>
          <option value="PENDING">Pending</option>
          <option value="VERIFIED">Verified</option>
          <option value="RECEIPT_SENT">Receipt Sent</option>
        </select>
        <button onClick={() => setModal({})} className="btn btn-primary shrink-0">
          <Plus className="h-4 w-4" /> Record Donation
        </button>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-stone-200 py-16 text-center">
          <BadgeIndianRupee className="mx-auto mb-3 h-10 w-10 text-stone-300" />
          <p className="text-stone-400">
            {initialDonations.length === 0 ? "No donations recorded yet." : "No results match your filter."}
          </p>
          {initialDonations.length === 0 && (
            <button onClick={() => setModal({})} className="mt-4 btn btn-primary">Record First Donation</button>
          )}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-stone-100 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-stone-100 bg-stone-50 text-left text-xs font-semibold uppercase tracking-wider text-stone-400">
                  <th className="px-5 py-3">Donor</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Cause</th>
                  <th className="px-4 py-3">Method</th>
                  <th className="px-4 py-3">Ref #</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-50">
                {filtered.map((d) => (
                  <>
                    <tr
                      key={d._id}
                      className="cursor-pointer hover:bg-stone-50/60 transition"
                      onClick={() => setExpanded(expanded === d._id ? null : d._id)}
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
                            {d.donorName.charAt(0).toUpperCase()}
                          </span>
                          <div>
                            <p className="font-semibold text-stone-900 leading-tight">{d.donorName}</p>
                            {d.submittedByDonor && (
                              <span className="text-[10px] text-emerald-600 font-semibold">self-reported</span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-stone-600 tabular-nums whitespace-nowrap">
                        {new Date(d.donationDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </td>
                      <td className="px-4 py-3.5 font-bold text-stone-900 tabular-nums">
                        {fmt(d.amount)}
                      </td>
                      <td className="px-4 py-3.5 text-stone-600 max-w-[130px] truncate">{d.cause}</td>
                      <td className="px-4 py-3.5 text-stone-500">{d.paymentMethod}</td>
                      <td className="px-4 py-3.5 font-mono text-xs text-stone-400">
                        {d.referenceNumber || "—"}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_META[d.status].class}`}>
                          {STATUS_META[d.status].label}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center justify-end gap-1" onClick={(e) => e.stopPropagation()}>
                          {/* Quick status cycle */}
                          {d.status === "PENDING" && (
                            <button
                              onClick={() => updateStatus(d._id, "VERIFIED")}
                              disabled={busy === d._id}
                              title="Mark Verified"
                              className="rounded-lg px-2 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 transition disabled:opacity-50"
                            >
                              {busy === d._id ? <Loader2 className="h-3 w-3 animate-spin" /> : "Verify"}
                            </button>
                          )}
                          {d.status === "VERIFIED" && (
                            <button
                              onClick={() => updateStatus(d._id, "RECEIPT_SENT")}
                              disabled={busy === d._id}
                              title="Mark Receipt Sent"
                              className="rounded-lg px-2 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-50 transition disabled:opacity-50"
                            >
                              {busy === d._id ? <Loader2 className="h-3 w-3 animate-spin" /> : "Receipt ✓"}
                            </button>
                          )}
                          <button
                            onClick={() => setModal({ donation: d })}
                            className="grid h-7 w-7 place-items-center rounded-lg text-stone-400 hover:bg-stone-100 hover:text-stone-700 transition"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => setDeleteTarget(d)}
                            className="grid h-7 w-7 place-items-center rounded-lg text-stone-400 hover:bg-red-50 hover:text-red-600 transition"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                          <ChevronDown className={`h-3.5 w-3.5 text-stone-300 transition-transform ${expanded === d._id ? "rotate-180" : ""}`} />
                        </div>
                      </td>
                    </tr>

                    {/* Expanded detail row */}
                    {expanded === d._id && (
                      <tr key={`exp-${d._id}`} className="bg-stone-50/80">
                        <td colSpan={8} className="px-5 py-4">
                          <div className="flex flex-wrap gap-5 text-sm text-stone-600">
                            <span className="flex items-center gap-1.5">
                              <Mail className="h-3.5 w-3.5 text-stone-400" />
                              <a href={`mailto:${d.donorEmail}`} className="text-emerald-700 hover:underline">{d.donorEmail}</a>
                            </span>
                            {d.donorPhone && (
                              <span className="flex items-center gap-1.5">
                                <Phone className="h-3.5 w-3.5 text-stone-400" />
                                {d.donorPhone}
                              </span>
                            )}
                            {d.notes && (
                              <span className="text-stone-500 italic">Note: {d.notes}</span>
                            )}
                            <span className="ml-auto text-xs text-stone-400">
                              Recorded {new Date(d.createdAt).toLocaleDateString("en-IN")}
                            </span>
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-100 px-6 py-4">
              <h2 className="font-semibold text-stone-900">
                {modal.donation ? "Edit Donation" : "Record New Donation"}
              </h2>
              <button onClick={closeModal} className="grid h-7 w-7 place-items-center rounded-full text-stone-400 hover:bg-stone-100">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[80vh] overflow-y-auto px-6 py-5">
              <DonationForm donation={modal.donation} onSuccess={onSuccess} onCancel={closeModal} />
            </div>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <h2 className="font-semibold text-stone-900">Delete Donation Record?</h2>
            <p className="mt-2 text-sm text-stone-600">
              Permanently delete <strong>{deleteTarget.donorName}</strong>'s donation of{" "}
              <strong>{fmt(deleteTarget.amount)}</strong>? This cannot be undone.
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button onClick={() => setDeleteTarget(null)} className="btn btn-ghost">Cancel</button>
              <button
                onClick={confirmDelete}
                disabled={!!busy}
                className="btn bg-red-600 text-white hover:bg-red-700"
              >
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
