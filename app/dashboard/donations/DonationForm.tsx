"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { CAUSES, PAYMENT_METHODS } from "@/lib/donationConstants";
import type { DonationType } from "./page";

const schema = z.object({
  donorName:       z.string().min(1, "Name is required"),
  donorEmail:      z.string().email("Valid email required"),
  donorPhone:      z.string().optional(),
  amount:          z.number().min(1, "Must be at least ₹1"),
  cause:           z.enum(CAUSES),
  paymentMethod:   z.enum(PAYMENT_METHODS),
  referenceNumber: z.string().optional(),
  donationDate:    z.string().min(1, "Date is required"),
  notes:           z.string().optional(),
  status:          z.enum(["PENDING", "VERIFIED", "RECEIPT_SENT"]),
});

type FormData = z.infer<typeof schema>;

interface Props {
  donation?: DonationType;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function DonationForm({ donation, onSuccess, onCancel }: Props) {
  const isEdit = !!donation;
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      donorName:       donation?.donorName ?? "",
      donorEmail:      donation?.donorEmail ?? "",
      donorPhone:      donation?.donorPhone ?? "",
      amount:          donation?.amount ?? undefined,
      cause:           (donation?.cause as typeof CAUSES[number]) ?? "General Fund",
      paymentMethod:   (donation?.paymentMethod as typeof PAYMENT_METHODS[number]) ?? "Bank Transfer",
      referenceNumber: donation?.referenceNumber ?? "",
      donationDate:    donation ? donation.donationDate.slice(0, 10) : new Date().toISOString().slice(0, 10),
      notes:           donation?.notes ?? "",
      status:          donation?.status ?? "PENDING",
    },
  });

  async function onSubmit(data: FormData) {
    setSaving(true);
    setError("");
    try {
      const url = isEdit ? `/api/v1/donations/${donation!._id}` : "/api/v1/donations";
      const payload = isEdit ? data : { ...data, _adminCreate: true };
      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to save");
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-stone-700">Donor Name *</label>
          <input {...register("donorName")} className="input w-full" placeholder="Full name" />
          {errors.donorName && <p className="mt-1 text-xs text-red-600">{errors.donorName.message}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-stone-700">Email *</label>
          <input {...register("donorEmail")} className="input w-full" placeholder="donor@email.com" />
          {errors.donorEmail && <p className="mt-1 text-xs text-red-600">{errors.donorEmail.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-stone-700">Phone</label>
          <input {...register("donorPhone")} className="input w-full" placeholder="+91 98765 43210" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-stone-700">Amount (₹) *</label>
          <input {...register("amount", { valueAsNumber: true })} type="number" min="1" className="input w-full" placeholder="5000" />
          {errors.amount && <p className="mt-1 text-xs text-red-600">{errors.amount.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-stone-700">Cause *</label>
          <select {...register("cause")} className="input w-full">
            {CAUSES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-stone-700">Payment Method *</label>
          <select {...register("paymentMethod")} className="input w-full">
            {PAYMENT_METHODS.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-stone-700">Donation Date *</label>
          <input {...register("donationDate")} type="date" className="input w-full" />
          {errors.donationDate && <p className="mt-1 text-xs text-red-600">{errors.donationDate.message}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-stone-700">Reference / UTR No.</label>
          <input {...register("referenceNumber")} className="input w-full" placeholder="UTR or cheque number" />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-stone-700">Status</label>
        <select {...register("status")} className="input w-full">
          <option value="PENDING">Pending Verification</option>
          <option value="VERIFIED">Verified</option>
          <option value="RECEIPT_SENT">Receipt Sent</option>
        </select>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-stone-700">Notes</label>
        <textarea {...register("notes")} rows={2} className="input w-full resize-none" placeholder="Any additional notes..." />
      </div>

      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      <div className="flex justify-end gap-3 pt-1">
        <button type="button" onClick={onCancel} className="btn btn-ghost">Cancel</button>
        <button type="submit" disabled={saving} className="btn btn-primary">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : isEdit ? "Save Changes" : "Record Donation"}
        </button>
      </div>
    </form>
  );
}
