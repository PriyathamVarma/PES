import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import AnnouncementForm from "../AnnouncementForm";

export default function NewAnnouncementPage() {
  return (
    <div>
      <DashboardTopBar
        title="New Notification"
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Notifications", href: "/dashboard/announcements" },
          { label: "New" },
        ]}
      />
      <div className="p-5 sm:p-7">
        <AnnouncementForm />
      </div>
    </div>
  );
}
