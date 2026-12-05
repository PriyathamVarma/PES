export const dynamic = "force-dynamic";
import { requireAuth } from "@/lib/serverAuth";
import { connectDB } from "@/lib/mongodb";
import LeadershipMemberModel from "@/lib/models/LeadershipMember";
import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import LeadershipClient from "./LeadershipClient";

export type LeadershipType = { _id: string; title: string; role: string; description: string; image: string; displayOrder: number; isActive: boolean };

export default async function LeadershipPage() {
  await requireAuth(["SUPER_ADMIN", "ADMIN"]);
  await connectDB();
  const raw = await LeadershipMemberModel.find().sort({ displayOrder: 1, createdAt: 1 }).lean();
  const members = raw.map((m) => ({ _id: String(m._id), title: m.title, role: m.role ?? "", description: m.description ?? "", image: m.image, displayOrder: m.displayOrder, isActive: m.isActive }));
  return <><DashboardTopBar title="Leadership Team" breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Leadership Team" }]} /><LeadershipClient initialMembers={members} /></>;
}
