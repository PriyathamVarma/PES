import { connectDB } from "@/lib/mongodb";
import LeadershipMemberModel from "@/lib/models/LeadershipMember";

export type PublicLeader = { title: string; role: string; description: string; image: string };

export async function getPublicLeadership(): Promise<PublicLeader[]> {
  try {
    await connectDB();
    const members = await LeadershipMemberModel.find({ isActive: true }).sort({ displayOrder: 1, createdAt: 1 }).lean();
    return members.map((member) => ({ title: member.title, role: member.role ?? "", description: member.description ?? "", image: member.image }));
  } catch (error) {
    console.error("Unable to load leadership team:", error);
  }
  return [];
}
