import { requireAuth } from "@/lib/serverAuth";
import { connectDB } from "@/lib/mongodb";
import UserModel from "@/lib/models/User";
import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import UsersClient from "./UsersClient";

export default async function UsersPage() {
  await requireAuth(["SUPER_ADMIN"]);
  await connectDB();
  const users = await UserModel.find({}, { password: 0 }).sort({ createdAt: -1 }).lean();
  const serialized = users.map((u) => ({
    _id: String(u._id),
    name: u.name,
    email: u.email,
    phone: u.phone,
    role: u.role,
    isActive: u.isActive,
    createdAt: u.createdAt.toISOString(),
  }));

  return (
    <div>
      <DashboardTopBar
        title="Users"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Users" }]}
      />
      <div className="p-5 sm:p-7">
        <UsersClient users={serialized} role="SUPER_ADMIN" />
      </div>
    </div>
  );
}
