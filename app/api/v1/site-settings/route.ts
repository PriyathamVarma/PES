import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { connectDB } from "@/lib/mongodb";
import SiteSettingsModel from "@/lib/models/SiteSettings";
import { requireApiAuth } from "@/lib/apiAuth";

const hexColor = z.string().regex(/^#[0-9a-fA-F]{6}$/, "Use a six-digit hex color");
const schema = z.object({
  focusAreas: z.array(z.object({ slug: z.string().min(1), color: hexColor, soft: hexColor, heroImage: z.string().optional() })).length(5),
});

export async function PUT(req: Request) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) return NextResponse.json({ error: "Invalid color settings", details: parsed.error.flatten() }, { status: 400 });
    await connectDB();
    await SiteSettingsModel.findOneAndUpdate({ key: "default" }, { key: "default", focusAreas: parsed.data.focusAreas }, { upsert: true, new: true, setDefaultsOnInsert: true });
    revalidatePath("/");
    revalidatePath("/focus");
    revalidatePath("/focus/womens-empowerment");
    revalidatePath("/focus/education");
    revalidatePath("/focus/health");
    revalidatePath("/focus/climate-change");
    revalidatePath("/focus/sustainable-development");
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("PUT /api/v1/site-settings:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
