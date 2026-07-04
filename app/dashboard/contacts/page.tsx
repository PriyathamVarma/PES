import { requireAuth } from "@/lib/serverAuth";
import { connectDB } from "@/lib/mongodb";
import ContactQueryModel from "@/lib/models/ContactQuery";
import UserModel from "@/lib/models/User";
import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import ContactsClient from "./ContactsClient";

export default async function ContactsPage() {
  await requireAuth(["SUPER_ADMIN", "ADMIN"]);
  await connectDB();
  const [contacts, users] = await Promise.all([
    ContactQueryModel.find().sort({ createdAt: -1 }).lean(),
    UserModel.find({ isActive: true }, { password: 0 }).lean(),
  ]);

  const serialized = contacts.map((c) => ({
    ...c,
    _id: String(c._id),
    assigneeId: c.assigneeId ? String(c.assigneeId) : undefined,
    createdAt: c.createdAt.toISOString(),
    updatedAt: c.updatedAt.toISOString(),
  }));

  const serializedUsers = users.map((u) => ({
    _id: String(u._id),
    name: u.name,
    email: u.email,
  }));

  return (
    <div>
      <DashboardTopBar
        title="Contact Queries"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Contacts" }]}
      />
      <div className="p-5 sm:p-7">
        <ContactsClient contacts={serialized} users={serializedUsers} role="SUPER_ADMIN" />
      </div>
    </div>
  );
}
