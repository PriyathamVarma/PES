export const dynamic = "force-dynamic";
import { requireAuth } from "@/lib/serverAuth";
import { connectDB } from "@/lib/mongodb";
import VolunteerStoryModel from "@/lib/models/VolunteerStory";
import VolunteerStoriesClient from "./VolunteerStoriesClient";

export type StoryType = {
  _id: string;
  volunteerName: string;
  role?: string;
  youtubeUrl: string;
  videoId: string;
  description?: string;
  displayOrder: number;
  isActive: boolean;
  createdAt: string;
};

export default async function VolunteerStoriesPage() {
  await requireAuth(["SUPER_ADMIN", "ADMIN"]);
  await connectDB();
  const raw = await VolunteerStoryModel.find().sort({ displayOrder: 1, createdAt: -1 }).lean();
  const stories: StoryType[] = raw.map((s) => ({
    _id:           String(s._id),
    volunteerName: s.volunteerName,
    role:          s.role,
    youtubeUrl:    s.youtubeUrl,
    videoId:       s.videoId,
    description:   s.description,
    displayOrder:  s.displayOrder,
    isActive:      s.isActive,
    createdAt:     s.createdAt.toISOString(),
  }));
  return <VolunteerStoriesClient initialStories={stories} />;
}
