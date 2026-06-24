import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import BlogModel from "@/lib/models/Blog";
import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import BlogForm from "../../BlogForm";

export default async function EditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connectDB();
  const blog = await BlogModel.findById(id).lean();
  if (!blog) notFound();

  const serialized = {
    ...blog,
    _id: String(blog._id),
    userId: blog.userId || "",
    createdAt: blog.createdAt.toISOString(),
    updatedAt: blog.updatedAt.toISOString(),
    publishedAt: blog.publishedAt?.toISOString(),
  };

  return (
    <div>
      <DashboardTopBar
        title="Edit Blog"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Blogs", href: "/dashboard/blogs" }, { label: "Edit" }]}
      />
      <div className="p-5 sm:p-7"><BlogForm blog={serialized} /></div>
    </div>
  );
}
