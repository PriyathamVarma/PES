import Link from "next/link";
import type { focusAreas } from "@/shared/siteData";

type FocusArea = (typeof focusAreas)[number];

export default function FocusCard({ area, variant = "compact" }: { area: FocusArea; variant?: "compact" | "wide" }) {
  const Icon = area.icon;

  if (variant === "wide") {
    return (
      <Link href={area.href} className="group grid overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.4fr]">
        <img src={area.image} alt="" className="h-56 w-full object-cover md:h-full" />
        <div className="flex items-center gap-7 p-7" style={{ background: `linear-gradient(90deg, ${area.soft}, #fff)` }}>
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full text-white shadow-sm" style={{ backgroundColor: area.color }}>
            <Icon className="h-8 w-8" />
          </span>
          <div>
            <h3 className="font-serif text-2xl font-bold" style={{ color: area.color }}>{area.title}</h3>
            <p className="mt-3 max-w-xl text-sm leading-7 text-stone-600">{area.description}</p>
            <span className="mt-4 inline-flex text-sm font-bold" style={{ color: area.color }}>Explore →</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={area.href} className="group rounded-xl p-[1px] shadow-sm transition hover:-translate-y-1 hover:shadow-xl" style={{ background: `linear-gradient(135deg, ${area.color}, ${area.color}cc)` }}>
      <div className="flex h-full min-h-[178px] flex-col items-center justify-center rounded-xl p-5 text-center text-white">
        <Icon className="mb-5 h-11 w-11 opacity-90" />
        <h3 className="font-serif text-lg font-bold leading-snug">{area.shortTitle}</h3>
        <span className="mt-4 h-1 w-1 rounded-full bg-white/80" />
      </div>
    </Link>
  );
}
