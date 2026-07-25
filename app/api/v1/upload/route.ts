export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin, STORAGE_BUCKET } from "@/lib/supabase";
import { v4 as uuidv4 } from "uuid";
import { requireApiAuth } from "@/lib/apiAuth";

export async function POST(req: NextRequest) {
  const auth = await requireApiAuth(["SUPER_ADMIN", "ADMIN"]);
  if (!auth.ok) return auth.response;
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const folder = (formData.get("folder") as string) || "general";

    if (!file) return NextResponse.json({ error: "No file provided" }, { status: 400 });

    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) return NextResponse.json({ error: "File too large (max 5MB)" }, { status: 400 });

    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: "Invalid file type. Use JPG, PNG, WebP, or GIF." }, { status: 400 });
    }

    const ext = file.name.split(".").pop() || "jpg";
    const fileName = `${folder}/${uuidv4()}.${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const { error } = await supabaseAdmin.storage
      .from(STORAGE_BUCKET)
      .upload(fileName, buffer, { contentType: file.type, upsert: false });

    if (error) {
      if (error.message.includes("Bucket not found") || error.message.includes("bucket") || error.message.includes("not found")) {
        return NextResponse.json({
          error: `Storage bucket "${STORAGE_BUCKET}" not found. Create a public bucket named "${STORAGE_BUCKET}" in Supabase Dashboard → Storage → New Bucket.`,
        }, { status: 503 });
      }
      if (error.message.includes("not have permission") || error.message.includes("Unauthorized")) {
        return NextResponse.json({
          error: "Storage not configured. Add SUPABASE_SERVICE_ROLE_KEY to .env.local (Supabase Dashboard → Settings → API → service_role).",
        }, { status: 503 });
      }
      throw new Error(error.message);
    }

    const { data } = supabaseAdmin.storage.from(STORAGE_BUCKET).getPublicUrl(fileName);
    return NextResponse.json({ url: data.publicUrl });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Upload failed. Please try again." }, { status: 500 });
  }
}
