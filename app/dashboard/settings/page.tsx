import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import { requireAuth } from "@/lib/serverAuth";
import { getConfiguredFocusAreas } from "@/lib/focusAreaSettings";
import SettingsClient from "./SettingsClient";

export default async function SettingsPage() {
  await requireAuth(["SUPER_ADMIN", "ADMIN"]);
  const configuredAreas = await getConfiguredFocusAreas();
  const initialFocusAreas = configuredAreas.map((area) => ({
    slug: area.slug,
    color: area.color,
    soft: area.soft,
    heroImage: area.heroImage ?? "",
    label: area.shortTitle,
  }));

  return (
    <div>
      <DashboardTopBar title="Settings" breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Settings" }]} />
      <div className="p-5 sm:p-7">
        <SettingsClient initialFocusAreas={initialFocusAreas} />
      </div>
    </div>
  );
}
