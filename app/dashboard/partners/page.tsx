import { requireAuth } from "@/lib/serverAuth";
import { connectDB } from "@/lib/mongodb";
import PartnerSectionModel from "@/lib/models/PartnerSection";
import PartnerModel from "@/lib/models/Partner";
import DashboardTopBar from "@/shared/components/dashboard/DashboardTopBar";
import PartnersClient from "./PartnersClient";

export default async function PartnersPage() {
  await requireAuth(["SUPER_ADMIN", "ADMIN"]);
  await connectDB();

  const [sectionDocs, partnerDocs] = await Promise.all([
    PartnerSectionModel.find().sort({ displayOrder: 1, createdAt: 1 }).lean(),
    PartnerModel.find().sort({ displayOrder: 1, name: 1 }).lean(),
  ]);

  const partnerMap = new Map<string, object[]>();
  for (const p of partnerDocs) {
    const sid = String(p.sectionId);
    if (!partnerMap.has(sid)) partnerMap.set(sid, []);
    partnerMap.get(sid)!.push({
      _id: String(p._id),
      sectionId: sid,
      name: p.name,
      logoUrl: p.logoUrl,
      websiteUrl: p.websiteUrl ?? "",
      description: p.description ?? "",
      location: p.location ?? "",
      displayOrder: p.displayOrder,
      isActive: p.isActive,
      createdAt: p.createdAt.toISOString(),
    });
  }

  const sections = sectionDocs.map((s) => ({
    _id: String(s._id),
    title: s.title,
    description: s.description,
    slug: s.slug,
    displayOrder: s.displayOrder,
    isActive: s.isActive,
    createdAt: s.createdAt.toISOString(),
    partners: (partnerMap.get(String(s._id)) ?? []) as PartnerType[],
  }));

  return (
    <div>
      <DashboardTopBar
        title="Partners & Associations"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Partners" }]}
      />
      <div className="p-5 sm:p-7">
        <PartnersClient initialSections={sections} />
      </div>
    </div>
  );
}

export type PartnerType = {
  _id: string;
  sectionId: string;
  name: string;
  logoUrl: string;
  websiteUrl: string;
  description: string;
  location: string;
  displayOrder: number;
  isActive: boolean;
  createdAt: string;
};

export type SectionType = {
  _id: string;
  title: string;
  description: string;
  slug: string;
  displayOrder: number;
  isActive: boolean;
  createdAt: string;
  partners: PartnerType[];
};
