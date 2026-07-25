export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import DonationModel, { CAUSES, PAYMENT_METHODS } from "@/lib/models/Donation";
import { requireApiAuth } from "@/lib/apiAuth";
import { z } from "zod";

const schema = z.object({
  donorName:       z.string().min(1).optional(),
  donorEmail:      z.string().email().optional(),
  donorPhone:      z.string().optional(),
  amount:          z.number().min(1).optional(),
  cause:           z.enum(CAUSES).optional(),
  paymentMethod:   z.enum(PAYMENT_METHODS).optional(),
  referenceNumber: z.string().optional(),
  donationDate:    z.string().optional(),
  notes:           z.string().optional(),
  status:          z.enum(["PENDING", "VERIFIED", "RECEIPT_SENT"]).optional(),
});

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const { id } = await params;
    await connectDB();
    const donation = await DonationModel.findById(id).lean();
    if (!donation) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ donation });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const { id } = await params;
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    await connectDB();
    const update: Record<string, unknown> = { ...parsed.data };
    if (parsed.data.donationDate) update.donationDate = new Date(parsed.data.donationDate);
    const donation = await DonationModel.findByIdAndUpdate(id, update, { new: true });
    if (!donation) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ donation });
  } catch (err) {
    console.error("PUT /api/v1/donations/[id]:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const { id } = await params;
    await connectDB();
    const donation = await DonationModel.findByIdAndDelete(id);
    if (!donation) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
