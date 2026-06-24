import { connectDB } from "@/lib/mongodb";
import UserModel from "@/lib/models/User";
import ProjectModel from "@/lib/models/Project";
import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import TaskForm from "../TaskForm";

export default async function NewTaskPage() {
  await connectDB();
  const [volunteers, projects] = await Promise.all([
    UserModel.find({ role: "VOLUNTEER", isActive: true }, { password: 0 }).lean(),
    ProjectModel.find({}, { title: 1 }).lean(),
  ]);

  return (
    <div>
      <DashboardTopBar
        title="New Task"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Tasks", href: "/dashboard/tasks" }, { label: "New" }]}
      />
      <div className="p-5 sm:p-7">
        <TaskForm
          volunteers={volunteers.map((v) => ({ _id: String(v._id), name: v.name, email: v.email }))}
          projects={projects.map((p) => ({ _id: String(p._id), title: p.title }))}
        />
      </div>
    </div>
  );
}
