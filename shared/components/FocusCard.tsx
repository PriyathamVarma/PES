import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { focusAreas } from "@/shared/siteData";

type FocusArea = (typeof focusAreas)[number];

export default function FocusCard({ area, variant = "compact" }: { area: FocusArea; variant?: "compact" | "wide" }) {
  if (variant === "wide") {
    return (
      <Link
        href={area.href}
        className="group grid overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.9fr_1.4fr]"
      >
        <img src={area.image} alt="" className="h-56 w-full object-cover md:h-full" />
        <div className="flex items-center gap-7 p-7" style={{ background: `linear-gradient(90deg, ${area.soft}, #fff)` }}>
          <div className="flex h-20 w-20 shrink-0 items-center justify-center">
            <Image src={area.logo} alt={area.shortTitle} width={80} height={80} className="h-20 w-20 object-contain" />
          </div>
          <div>
            <h3 className="font-serif text-2xl font-bold" style={{ color: area.color }}>{area.title}</h3>
            <p className="mt-3 max-w-xl text-sm leading-7 text-stone-600">{area.description}</p>
            <span className="mt-4 inline-flex text-sm font-bold" style={{ color: area.color }}>Explore →</span>
          </div>
        </div>
      </Link>
    );
  }

  // Compact variant — used on homepage 5-column grid
  return (
    <Link
      href={area.href}
      className="group flex flex-col overflow-hidden rounded-2xl border border-stone-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
    >
      {/* Bold colour bar at top */}
      <div className="h-2 w-full shrink-0" style={{ backgroundColor: area.color }} />

      {/* Card body on the soft pastel — white-background logos blend seamlessly */}
      <div
        className="flex flex-1 flex-col items-center justify-center gap-3 px-4 py-6 text-center"
        style={{ backgroundColor: area.soft }}
      >
        <div className="flex h-24 w-24 items-center justify-center">
          <Image
            src={area.logo}
            alt={area.shortTitle}
            width={96}
            height={96}
            className="h-24 w-24 object-contain"
          />
        </div>

        <h3
          className="font-serif text-sm font-bold leading-snug"
          style={{ color: area.color }}
        >
          {area.shortTitle}
        </h3>

        <span
          className="inline-flex items-center gap-1 text-xs font-semibold opacity-0 transition-all group-hover:opacity-100"
          style={{ color: area.color }}
        >
          Explore <ArrowRight className="h-3 w-3" />
        </span>
      </div>
    </Link>
  );
}
