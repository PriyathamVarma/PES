import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Approach {
  icon: LucideIcon;
  label: string;
}

interface ImpactStat {
  value: string;
  label: string;
}

interface Story {
  image: string;
  title: string;
}

interface FocusPageLayoutProps {
  breadcrumb: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  heroImage: string;
  heroOverlayClass: string;
  accentColor: string;
  accentBg: string;
  approaches: Approach[];
  stats: ImpactStat[];
  stories: Story[];
  ctaTitle: string;
  ctaDesc: string;
  ctaImage: string;
}

export default function FocusPageLayout({
  breadcrumb,
  heroTitle,
  heroSubtitle,
  heroCta,
  heroImage,
  heroOverlayClass,
  accentColor,
  accentBg,
  approaches,
  stats,
  stories,
  ctaTitle,
  ctaDesc,
  ctaImage,
}: FocusPageLayoutProps) {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image src={heroImage} alt={heroTitle} fill className="object-cover object-center" priority />
          <div className={`absolute inset-0 ${heroOverlayClass}`} />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 w-full">
          <nav className="flex items-center gap-2 text-white/60 text-xs mb-5">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/focus" className="hover:text-white transition-colors">Our Focus Areas</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white">{breadcrumb}</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-xl leading-tight mb-4">{heroTitle}</h1>
          <p className="text-white/80 text-sm max-w-md mb-7 leading-relaxed">{heroSubtitle}</p>
          <Link
            href="/donate"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border-2 border-white text-white text-sm font-semibold hover:bg-white/10 transition-colors"
          >
            {heroCta}
          </Link>
        </div>
      </section>

      {/* ── Approach ── */}
      <section className="bg-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground-heading text-center mb-10">Our Approach</h2>
          <div className="flex flex-wrap justify-center gap-8 lg:gap-16">
            {approaches.map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-3 text-center">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${accentBg}`}>
                  <Icon className={`w-6 h-6 ${accentColor}`} />
                </div>
                <span className="text-xs font-medium text-foreground-heading max-w-[7rem] leading-snug">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Impact ── */}
      <section className="bg-surface py-12 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground-heading text-center mb-10">Our Impact</h2>
          <div className="flex flex-wrap justify-center gap-6 lg:gap-0 lg:divide-x lg:divide-border">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center text-center px-6 py-2">
                <span className={`text-3xl font-bold ${accentColor}`}>{s.value}</span>
                <span className="text-foreground-muted text-xs mt-1 max-w-[9rem] leading-snug">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Success Stories ── */}
      <section className="bg-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground-heading">Success Stories</h2>
            <Link href="/focus" className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
              View All Stories <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {stories.map((s) => (
              <div key={s.title} className="group rounded-2xl overflow-hidden border border-border bg-white hover:shadow-md transition-all">
                <div className="relative h-48 overflow-hidden">
                  <Image src={s.image} alt={s.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-foreground-heading leading-snug">{s.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-surface py-12 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground-heading mb-3">{ctaTitle}</h2>
              <p className="text-foreground-body text-sm leading-relaxed mb-6">{ctaDesc}</p>
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-hover transition-colors"
              >
                Donate Now <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image src={ctaImage} alt={ctaTitle} fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
