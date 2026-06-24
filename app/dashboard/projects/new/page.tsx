import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import ProjectForm from "../ProjectForm";

export default function NewProjectPage() {
  return (
    <div>
      <DashboardTopBar
        title="New Project"
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Projects", href: "/dashboard/projects" },
          { label: "New" },
        ]}
      />
      <div className="p-5 sm:p-7">
        <ProjectForm />
      </div>
    </div>
  );
}
