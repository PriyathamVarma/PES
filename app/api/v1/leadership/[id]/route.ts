import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { connectDB } from "@/lib/mongodb";
import LeadershipMemberModel from "@/lib/models/LeadershipMember";
import { requireApiAuth } from "@/lib/apiAuth";

const schema = z.object({
  title: z.string().min(1).optional(), role: z.string().optional(), description: z.string().optional(),
  image: z.string().min(1).optional(), displayOrder: z.number().min(0).optional(), isActive: z.boolean().optional(),
});

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid team member details" }, { status: 400 });
  await connectDB();
  const member = await LeadershipMemberModel.findByIdAndUpdate((await params).id, parsed.data, { new: true });
  if (!member) return NextResponse.json({ error: "Team member not found" }, { status: 404 });
  revalidatePath("/about");
  revalidatePath("/");
  return NextResponse.json({ member });
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  await connectDB();
  await LeadershipMemberModel.findByIdAndDelete((await params).id);
  revalidatePath("/about");
  revalidatePath("/");
  return NextResponse.json({ success: true });
}
