import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { connectDB } from "@/lib/mongodb";
import PartnerSectionModel from "@/lib/models/PartnerSection";
import PartnerModel from "@/lib/models/Partner";

export const revalidate = 60;

async function getData() {
  await connectDB();
  const [sections, partners] = await Promise.all([
    PartnerSectionModel.find({ isActive: true }).sort({ displayOrder: 1, createdAt: 1 }).lean(),
    PartnerModel.find({ isActive: true }).sort({ displayOrder: 1, name: 1 }).lean(),
  ]);

  const partnerMap = new Map<string, typeof partners>();
  for (const p of partners) {
    const sid = String(p.sectionId);
    if (!partnerMap.has(sid)) partnerMap.set(sid, []);
    partnerMap.get(sid)!.push(p);
  }

  return sections.map((s) => ({
    _id: String(s._id),
    title: s.title,
    description: s.description,
    partners: (partnerMap.get(String(s._id)) ?? []).map((p) => ({
      _id: String(p._id),
      name: p.name,
      logoUrl: p.logoUrl,
      websiteUrl: p.websiteUrl ?? "",
      location: p.location ?? "",
    })),
  }));
}

export default async function PartnersPage() {
  const sections = await getData();
  const totalPartners = sections.reduce((acc, s) => acc + s.partners.length, 0);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-stone-950">
        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, #195d2be8 0%, #195d2bbd 42%, rgba(0,0,0,.2) 100%)" }} />
        <div className="relative min-h-[320px] px-5 py-16 sm:px-8 lg:px-16 lg:py-20">
          <div className="max-w-2xl text-white">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-white/80">Collaboration</p>
            <h1 className="font-serif text-4xl font-bold leading-tight drop-shadow-sm sm:text-5xl lg:text-6xl">
              Partnerships for meaningful change
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/90">
              Working together to turn shared purpose into action and lasting impact
            </p>
          </div>
        </div>
      </section>

      {/* Partners section */}
      <section className="relative overflow-hidden bg-white py-16 sm:py-20">
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full bg-emerald-50 opacity-70" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-[320px] w-[320px] rounded-full bg-emerald-50 opacity-60" />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          {/* Page title block */}
          <div className="mb-14 text-center">
            <h2 className="font-serif text-3xl font-bold text-stone-900 sm:text-4xl">
              Our Partner &amp; Association
            </h2>
            <p className="mt-2 max-w-2xl mx-auto text-sm text-stone-500">
              PES collaborates with government, corporates, institutions and development partners to design and implement solutions that respond to real community needs
            </p>
            <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-emerald-600" />
          </div>

          {sections.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-lg text-stone-400">Partner information coming soon.</p>
            </div>
          ) : (
            <div className="space-y-14">
              {sections.map((section) => (
                <div key={section._id}>
                  {/* Section label */}
                  <div className="mb-6 flex items-center gap-4">
                    <span className="inline-flex items-center rounded-lg bg-emerald-50 px-4 py-1.5 font-serif text-sm font-bold text-emerald-800 ring-1 ring-emerald-200">
                      {section.title}
                    </span>
                    <div className="h-px flex-1 bg-stone-100" />
                  </div>

                  {section.description && (
                    <p className="mb-6 max-w-2xl text-sm leading-relaxed text-stone-500">
                      {section.description}
                    </p>
                  )}

                  {section.partners.length === 0 ? (
                    <p className="text-sm text-stone-400">No partners in this section yet.</p>
                  ) : (
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                      {section.partners.map((partner) => (
                        <PartnerCard key={partner._id} partner={partner} />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Stats strip */}
          {totalPartners > 0 && (
            <div className="mt-16 rounded-2xl bg-emerald-50 px-8 py-6 text-center ring-1 ring-emerald-100">
              <p className="font-serif text-2xl font-bold text-emerald-900">
                {totalPartners}+ Partner Organisations
              </p>
              <p className="mt-1 text-sm text-emerald-700">across {sections.length} collaboration categories</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA strip */}
      <section className="bg-emerald-800 px-5 py-12 text-white sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-xl font-serif text-3xl font-bold">
            Interested in partnering with PES?
          </h2>
          <Link href="/contact" className="btn bg-white text-emerald-800 hover:bg-white/90 shrink-0">
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}

type PartnerData = {
  _id: string;
  name: string;
  logoUrl: string;
  websiteUrl: string;
  location: string;
};

function PartnerCard({ partner }: { partner: PartnerData }) {
  const inner = (
    <div className="group flex flex-col items-center rounded-2xl border border-stone-100 bg-white px-5 py-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      {/* Logo — padded container so object-contain has room to breathe */}
      <div className="relative h-20 w-full">
        <Image
          src={partner.logoUrl}
          alt={partner.name}
          fill
          sizes="(max-width: 640px) 33vw, (max-width: 768px) 25vw, (max-width: 1024px) 20vw, 16vw"
          className="object-contain transition duration-300 group-hover:scale-105"
          unoptimized
        />
      </div>

      {/* Name */}
      <p className="mt-4 line-clamp-2 text-center text-xs font-semibold leading-tight text-stone-600">
        {partner.name}
      </p>
      {partner.websiteUrl && (
        <span className="mt-1.5 flex items-center gap-1 text-[10px] font-medium text-emerald-600">
          <ExternalLink className="h-2.5 w-2.5" /> Visit site
        </span>
      )}
    </div>
  );

  if (partner.websiteUrl) {
    return (
      <a href={partner.websiteUrl} target="_blank" rel="noreferrer noopener" title={partner.name}>
        {inner}
      </a>
    );
  }
  return <div title={partner.name}>{inner}</div>;
}
