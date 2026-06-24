import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";

export default function SettingsPage() {
  return (
    <div>
      <DashboardTopBar title="Settings" breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Settings" }]} />
      <div className="p-5 sm:p-7">
        <div className="mx-auto max-w-lg space-y-6">
          <div className="rounded-2xl border border-stone-100 bg-white p-6 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-stone-800">Dashboard Settings</h2>
            <div className="rounded-2xl border border-amber-100 bg-amber-50 p-5 text-sm text-amber-800">
              <p className="font-semibold">Authentication coming soon</p>
              <p className="mt-1 text-amber-700">Supabase OAuth will be added to enable user profiles and role-based access.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
