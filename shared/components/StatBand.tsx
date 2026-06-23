import { stats } from "@/shared/siteData";

export default function StatBand() {
  return (
    <section id="impact" className="border-y border-emerald-900/10 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-10 sm:px-8 lg:grid-cols-4">
        {stats.map(({ value, label, icon: Icon }) => (
          <div key={label} className="flex items-center justify-center gap-4 text-center lg:border-r lg:last:border-r-0 lg:border-emerald-900/10">
            <Icon className="h-9 w-9 shrink-0 text-emerald-600" />
            <div className="text-left">
              <p className="font-serif text-3xl font-bold text-stone-950">{value}</p>
              <p className="text-sm font-semibold text-stone-500">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
