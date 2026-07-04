import { requireAuth } from "@/lib/serverAuth";
import { connectDB } from "@/lib/mongodb";
import AnnouncementModel from "@/lib/models/Announcement";
import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import Link from "next/link";
import AnnouncementsClient from "./AnnouncementsClient";

export default async function AnnouncementsPage() {
  await requireAuth(["SUPER_ADMIN", "ADMIN"]);
  await connectDB();
  const items = await AnnouncementModel.find().sort({ order: 1, createdAt: -1 }).lean();

  const serialized = items.map((a) => ({
    _id:           String(a._id),
    title:         a.title,
    showInMarquee: a.showInMarquee,
    isActive:      a.isActive,
    order:         a.order,
    createdAt:     a.createdAt.toISOString(),
  }));

  return (
    <div>
      <DashboardTopBar
        title="Notifications"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Notifications" }]}
        actions={
          <Link href="/dashboard/announcements/new" className="btn btn-primary">
            + New Notification
          </Link>
        }
      />
      <div className="p-5 sm:p-7">
        <AnnouncementsClient items={serialized} />
      </div>
    </div>
  );
}
