"use client";

import { useState } from "react";
import { Check, Copy, Loader2 } from "lucide-react";
import { CAUSES } from "@/lib/donationConstants";

// ── Bank details — update these as needed ────────────────────────────────────
const BANK = {
  accountName:   "Prakriti Environment Society",
  bankName:      "State Bank of India",
  accountNumber: "XXXXXXXXXXXXXXXX",
  ifsc:          "SBIN0XXXXXX",
  branch:        "New Delhi Main Branch",
  upiId:         "pesngoindia@sbi",
};
// ─────────────────────────────────────────────────────────────────────────────

type Field = keyof typeof BANK;

export default function DonateContent() {
  const [copied, setCopied] = useState<Field | null>(null);
  const [step, setStep] = useState<"details" | "notify" | "done">("details");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [form, setForm] = useState({
    donorName:       "",
    donorEmail:      "",
    donorPhone:      "",
    amount:          "",
    cause:           "General Fund" as (typeof CAUSES)[number],
    paymentMethod:   "Bank Transfer" as const,
    referenceNumber: "",
    donationDate:    new Date().toISOString().slice(0, 10),
    notes:           "",
  });

  function copy(field: Field, value: string) {
    navigator.clipboard.writeText(value).catch(() => {});
    setCopied(field);
    setTimeout(() => setCopied(null), 2000);
  }

  function setField<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.donorName || !form.donorEmail || !form.amount || !form.donationDate) {
      setFormError("Please fill in all required fields.");
      return;
    }
    setFormError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/v1/donations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          amount: Number(form.amount),
        }),
      });
      if (!res.ok) throw new Error("Submission failed");
      setStep("done");
    } catch {
      setFormError("Something went wrong. Please try again or email us directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-5">
      {/* How to donate steps */}
      <div className="mt-8 rounded-2xl bg-white p-6 shadow-lg ring-1 ring-stone-100">
        <h2 className="font-serif text-2xl font-bold text-stone-900">How to Donate</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            { n: "1", title: "Choose a cause",    body: "Select the program area you'd like to support." },
            { n: "2", title: "Transfer funds",     body: "Use the bank details below to transfer your donation." },
            { n: "3", title: "Let us know",        body: "Fill in the confirmation form so we can send your receipt." },
          ].map(({ n, title, body }) => (
            <div key={n} className="flex gap-3">
              <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                {n}
              </span>
              <div>
                <p className="font-semibold text-stone-800">{title}</p>
                <p className="mt-0.5 text-sm text-stone-500">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bank details card */}
      <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-lg ring-1 ring-stone-100">
        <h3 className="mb-4 font-semibold text-stone-800">Bank Transfer Details</h3>
        <div className="divide-y divide-stone-50">
          {(
            [
              ["accountName",   "Account Name",   BANK.accountName],
              ["bankName",      "Bank",            BANK.bankName],
              ["accountNumber", "Account Number",  BANK.accountNumber],
              ["ifsc",          "IFSC Code",       BANK.ifsc],
              ["branch",        "Branch",          BANK.branch],
              ["upiId",         "UPI ID",          BANK.upiId],
            ] as [Field, string, string][]
          ).map(([key, label, value]) => (
            <div key={key} className="flex items-center justify-between gap-4 py-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">{label}</p>
                <p className="mt-0.5 font-semibold text-stone-900">{value}</p>
              </div>
              <button
                type="button"
                onClick={() => copy(key, value)}
                className="flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition hover:bg-emerald-50"
                style={{ color: copied === key ? "#166534" : "#6b7280" }}
              >
                {copied === key ? (
                  <><Check className="h-3.5 w-3.5" /> Copied</>
                ) : (
                  <><Copy className="h-3.5 w-3.5" /> Copy</>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Notification form / success */}
      {step === "done" ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-7 text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-emerald-600 text-white">
            <Check className="h-7 w-7" />
          </div>
          <h3 className="font-serif text-xl font-bold text-emerald-900">Thank you for your generosity!</h3>
          <p className="mt-2 text-sm text-emerald-700">
            We've received your donation notification. Our team will verify your transfer and send an official receipt to your email within 2–3 working days.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-stone-100">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-semibold text-stone-800">Confirm Your Donation</h3>
            <p className="text-xs text-stone-400">Fill this after completing the transfer</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-stone-500">Full Name *</label>
                <input
                  value={form.donorName}
                  onChange={(e) => setField("donorName", e.target.value)}
                  className="input w-full"
                  placeholder="Your full name"
                  required
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-stone-500">Email *</label>
                <input
                  type="email"
                  value={form.donorEmail}
                  onChange={(e) => setField("donorEmail", e.target.value)}
                  className="input w-full"
                  placeholder="email@example.com"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-stone-500">Phone</label>
                <input
                  value={form.donorPhone}
                  onChange={(e) => setField("donorPhone", e.target.value)}
                  className="input w-full"
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-stone-500">Amount Transferred (₹) *</label>
                <input
                  type="number"
                  min="1"
                  value={form.amount}
                  onChange={(e) => setField("amount", e.target.value)}
                  className="input w-full"
                  placeholder="5000"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-stone-500">Cause</label>
                <select
                  value={form.cause}
                  onChange={(e) => setField("cause", e.target.value as typeof form.cause)}
                  className="input w-full"
                >
                  {CAUSES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-stone-500">Date of Transfer *</label>
                <input
                  type="date"
                  value={form.donationDate}
                  onChange={(e) => setField("donationDate", e.target.value)}
                  className="input w-full"
                  required
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-stone-500">
                UTR / Reference Number
              </label>
              <input
                value={form.referenceNumber}
                onChange={(e) => setField("referenceNumber", e.target.value)}
                className="input w-full font-mono"
                placeholder="Transaction reference or UTR number"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-stone-500">Message (optional)</label>
              <textarea
                value={form.notes}
                onChange={(e) => setField("notes", e.target.value)}
                rows={2}
                className="input w-full resize-none"
                placeholder="Any message for the PES team…"
              />
            </div>

            {formError && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{formError}</p>
            )}

            <button type="submit" disabled={submitting} className="btn btn-primary w-full justify-center">
              {submitting ? (
                <><Loader2 className="h-4 w-4 animate-spin" /> Submitting…</>
              ) : (
                "I've Completed the Transfer"
              )}
            </button>

            <p className="text-center text-xs text-stone-400">
              We'll verify your transfer and send an 80G receipt within 2–3 working days.
            </p>
          </form>
        </div>
      )}
    </div>
  );
}
