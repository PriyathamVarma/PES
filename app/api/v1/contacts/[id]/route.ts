export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { requireApiAuth } from "@/lib/apiAuth";
import ContactQueryModel from "@/lib/models/ContactQuery";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    await connectDB();
    const { id } = await params;
    const contact = await ContactQueryModel.findById(id).lean();
    if (!contact) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ contact });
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
    await connectDB();

    // Separate fields to $set vs $unset (null values mean "remove the field")
    const $set: Record<string, unknown> = {};
    const $unset: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(body)) {
      if (v === null) $unset[k] = "";
      else $set[k] = v;
    }
    const update: Record<string, unknown> = {};
    if (Object.keys($set).length) update.$set = $set;
    if (Object.keys($unset).length) update.$unset = $unset;

    const contact = await ContactQueryModel.findByIdAndUpdate(id, update, { new: true });
    if (!contact) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ contact });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
