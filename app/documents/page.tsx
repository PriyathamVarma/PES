import Link from "next/link";
import { Download } from "lucide-react";
import PageHero from "@/shared/components/PageHero";
import { documents } from "@/shared/siteData";

const filters = ["All", "Registrations", "Certifications", "Reports", "Policies", "Annual Reports"];

export default function DocumentsPage() {
  return (
    <>
      <PageHero
        title="Documents & Reports"
        description="Transparency is at the core of everything we do. Access key documents, registrations and reports."
        image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1600&q=80"
        color="#5b4b36"
      />

      <section className="section bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-wrap gap-3">
            {filters.map((filter, index) => (
              <button
                key={filter}
                className={`rounded-full border px-5 py-2 text-sm font-bold ${
                  index === 0 ? "border-emerald-700 bg-emerald-700 text-white" : "border-stone-200 bg-white text-stone-700"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
            {documents.map(({ name, type, meta, icon: Icon }) => (
              <div key={name} className="grid gap-4 border-b border-stone-100 p-5 last:border-b-0 md:grid-cols-[1.4fr_0.7fr_1fr_auto] md:items-center">
                <div className="flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="font-serif text-xl font-bold text-stone-950">{name}</h2>
                </div>
                <p className="text-sm font-semibold text-stone-500">{type}</p>
                <p className="text-sm text-stone-500">{meta}</p>
                <Link href="#" className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 px-4 py-2 text-sm font-bold text-emerald-700">
                  View <Download className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-5 rounded-2xl bg-stone-50 p-7 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-serif text-2xl font-bold text-stone-950">Can’t find what you’re looking for?</h3>
              <p className="mt-2 text-stone-600">Contact us and we will be happy to help.</p>
            </div>
            <Link href="/contact" className="btn btn-primary justify-center">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
