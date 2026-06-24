import { connectDB } from "@/lib/mongodb";
import ContactQueryModel from "@/lib/models/ContactQuery";
import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import ContactsClient from "./ContactsClient";

export default async function ContactsPage() {
  await connectDB();
  const contacts = await ContactQueryModel.find().sort({ createdAt: -1 }).lean();
  const serialized = contacts.map((c) => ({
    ...c,
    _id: String(c._id),
    assigneeId: c.assigneeId ? String(c.assigneeId) : undefined,
    createdAt: c.createdAt.toISOString(),
    updatedAt: c.updatedAt.toISOString(),
  }));

  return (
    <div>
      <DashboardTopBar
        title="Contact Queries"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Contacts" }]}
      />
      <div className="p-5 sm:p-7">
        <ContactsClient contacts={serialized} role="SUPER_ADMIN" />
      </div>
    </div>
  );
}
