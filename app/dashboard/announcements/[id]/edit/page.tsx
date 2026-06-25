import { connectDB } from "@/lib/mongodb";
import AnnouncementModel from "@/lib/models/Announcement";
import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import AnnouncementForm from "../../AnnouncementForm";
import { notFound } from "next/navigation";

export default async function EditAnnouncementPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connectDB();
  const { id } = await params;
  const a = await AnnouncementModel.findById(id).lean();
  if (!a) notFound();

  const data = {
    _id:           String(a._id),
    title:         a.title,
    content:       a.content,
    link:          a.link ?? "",
    order:         a.order,
    showInMarquee: a.showInMarquee,
    isActive:      a.isActive,
  };

  return (
    <div>
      <DashboardTopBar
        title="Edit Notification"
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Notifications", href: "/dashboard/announcements" },
          { label: "Edit" },
        ]}
      />
      <div className="p-5 sm:p-7">
        <AnnouncementForm announcement={data} />
      </div>
    </div>
  );
}
