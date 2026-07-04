import { requireAuth } from "@/lib/serverAuth";
import { connectDB } from "@/lib/mongodb";
import BlogModel from "@/lib/models/Blog";
import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import BlogsClient from "./BlogsClient";
import Link from "next/link";
import { Plus } from "lucide-react";

export default async function BlogsPage() {
  await requireAuth(["SUPER_ADMIN", "ADMIN"]);
  await connectDB();
  const blogs = await BlogModel.find().sort({ createdAt: -1 }).lean();
  const serialized = blogs.map((b) => ({
    ...b,
    _id: String(b._id),
    userId: b.userId || "",
    createdAt: b.createdAt.toISOString(),
    updatedAt: b.updatedAt.toISOString(),
    publishedAt: b.publishedAt?.toISOString(),
  }));

  return (
    <div>
      <DashboardTopBar
        title="Blogs"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Blogs" }]}
        actions={
          <Link href="/dashboard/blogs/new" className="flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white shadow hover:bg-emerald-800">
            <Plus className="h-4 w-4" /> New Blog
          </Link>
        }
      />
      <div className="p-5 sm:p-7">
        <BlogsClient blogs={serialized} role="SUPER_ADMIN" />
      </div>
    </div>
  );
}
