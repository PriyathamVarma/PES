import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import AlbumForm from "../AlbumForm";

export default function NewAlbumPage() {
  return (
    <div>
      <DashboardTopBar
        title="New Album"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Gallery", href: "/dashboard/gallery" }, { label: "New" }]}
      />
      <div className="p-5 sm:p-7"><AlbumForm /></div>
    </div>
  );
}
