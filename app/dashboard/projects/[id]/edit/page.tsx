import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import ProjectModel from "@/lib/models/Project";
import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import ProjectForm from "../../ProjectForm";

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connectDB();
  const project = await ProjectModel.findById(id).lean();
  if (!project) notFound();

  const serialized = {
    ...project,
    _id: String(project._id),
    createdAt: project.createdAt.toISOString(),
    updatedAt: project.updatedAt.toISOString(),
    startDate: project.startDate?.toISOString(),
    endDate: project.endDate?.toISOString(),
  };

  return (
    <div>
      <DashboardTopBar
        title="Edit Project"
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Projects", href: "/dashboard/projects" },
          { label: "Edit" },
        ]}
      />
      <div className="p-5 sm:p-7">
        <ProjectForm project={serialized} />
      </div>
    </div>
  );
}
