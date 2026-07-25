export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import DonationModel, { CAUSES, PAYMENT_METHODS } from "@/lib/models/Donation";
import { requireApiAuth } from "@/lib/apiAuth";
import { z } from "zod";

const publicSchema = z.object({
  donorName:       z.string().min(1),
  donorEmail:      z.string().email(),
  donorPhone:      z.string().optional(),
  amount:          z.number().min(1),
  cause:           z.enum(CAUSES),
  paymentMethod:   z.enum(PAYMENT_METHODS),
  referenceNumber: z.string().optional(),
  donationDate:    z.string().min(1),
  notes:           z.string().optional(),
});

const adminSchema = publicSchema.extend({
  status: z.enum(["PENDING", "VERIFIED", "RECEIPT_SENT"]).optional(),
});

export async function GET(req: NextRequest) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const cause  = searchParams.get("cause");
    const query: Record<string, unknown> = {};
    if (status) query.status = status;
    if (cause)  query.cause  = cause;
    const donations = await DonationModel.find(query).sort({ donationDate: -1, createdAt: -1 }).lean();
    return NextResponse.json({ donations });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

// Public: donor submits their own details after bank transfer
// Admin: create a donation manually (requires auth checked separately)
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const isAdminCall = body._adminCreate === true;

    if (isAdminCall) {
      const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
      if (!auth.ok) return auth.response;
      const parsed = adminSchema.safeParse(body);
      if (!parsed.success) return NextResponse.json({ error: "Invalid input", details: parsed.error.flatten() }, { status: 400 });
      await connectDB();
      const { ...data } = parsed.data;
      const donation = await DonationModel.create({
        ...data,
        donationDate: new Date(data.donationDate),
        submittedByDonor: false,
      });
      return NextResponse.json({ donation }, { status: 201 });
    }

    // Public submission from donor
    const parsed = publicSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid input", details: parsed.error.flatten() }, { status: 400 });
    await connectDB();
    const donation = await DonationModel.create({
      ...parsed.data,
      donationDate: new Date(parsed.data.donationDate),
      status: "PENDING",
      submittedByDonor: true,
    });
    return NextResponse.json({ ok: true, donationId: String(donation._id) }, { status: 201 });
  } catch (err) {
    console.error("POST /api/v1/donations:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
