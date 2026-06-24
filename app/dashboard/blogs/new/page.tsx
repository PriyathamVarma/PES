import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import BlogForm from "../BlogForm";

export default function NewBlogPage() {
  return (
    <div>
      <DashboardTopBar
        title="New Blog Post"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Blogs", href: "/dashboard/blogs" }, { label: "New" }]}
      />
      <div className="p-5 sm:p-7"><BlogForm /></div>
    </div>
  );
}
