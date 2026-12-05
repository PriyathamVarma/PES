import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { connectDB } from "@/lib/mongodb";
import LeadershipMemberModel from "@/lib/models/LeadershipMember";
import { requireApiAuth } from "@/lib/apiAuth";

const schema = z.object({
  title: z.string().min(1), role: z.string().optional(), description: z.string().optional(),
  image: z.string().min(1), displayOrder: z.number().min(0).optional(), isActive: z.boolean().optional(),
});

export async function POST(req: Request) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Title and image are required" }, { status: 400 });
  await connectDB();
  const member = await LeadershipMemberModel.create(parsed.data);
  revalidatePath("/about");
  revalidatePath("/");
  return NextResponse.json({ member }, { status: 201 });
}
