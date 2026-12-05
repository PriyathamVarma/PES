import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import PageHero from "@/shared/components/PageHero";
import { getConfiguredFocusAreas } from "@/lib/focusAreaSettings";

export default async function FocusPage() {
  const focusAreas = await getConfiguredFocusAreas();
  return (
    <>
      <PageHero
        title="Creating change where it matters most."
        description="PES works with communities to address the social, economic and environmental challenges that shape their lives. Our work spans five interconnected areas, each contributing to a more equitable, resilient and sustainable society"
        image="https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1600&q=80"
        color="#195d2b"
      />

      <section className="section bg-white">
        <div className="mx-auto max-w-6xl space-y-6">
          {focusAreas.map((area, i) => {
            const imageRight = i % 2 === 1;
            return (
              <Link
                key={area.slug}
                href={area.href}
                className="group grid h-[340px] overflow-hidden rounded-2xl border border-stone-100 shadow-sm transition hover:shadow-xl md:grid-cols-2"
              >
                {/* Image panel */}
                <div className={`relative overflow-hidden ${imageRight ? "md:order-last" : ""}`}>
                  <img
                    src={area.image}
                    alt={area.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {/* subtle colour tint overlay on hover */}
                  <div
                    className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-20"
                    style={{ backgroundColor: area.color }}
                  />
                </div>

                {/* Content panel */}
                <div
                  className="flex h-full flex-col justify-center gap-4 px-8 py-8 lg:px-10"
                  style={{ backgroundColor: area.soft }}
                >
                  {/* Logo */}
                  <div className="flex h-16 w-16 items-center justify-center">
                    <Image
                      src={area.logo}
                      alt={area.shortTitle}
                      width={64}
                      height={64}
                      className="h-14 w-14 object-contain"
                    />
                  </div>

                  {/* Title */}
                  <div>
                    <p
                      className="mb-1 text-xs font-bold uppercase tracking-widest"
                      style={{ color: area.color }}
                    >
                      Focus Area {String(i + 1).padStart(2, "0")}
                    </p>
                    <h2
                      className="font-serif text-xl font-bold leading-snug lg:text-2xl"
                      style={{ color: area.color }}
                    >
                      {area.title}
                    </h2>
                  </div>

                  {/* Description */}
                  <p className="line-clamp-2 text-sm leading-relaxed text-stone-600">
                    {area.description}
                  </p>

                  {/* CTA */}
                  <span
                    className="inline-flex items-center gap-1.5 text-sm font-bold transition group-hover:gap-3"
                    style={{ color: area.color }}
                  >
                    Explore <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-emerald-800 px-5 py-12 text-white sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-xl font-serif text-3xl font-bold">
            Together, we can create lasting change for people and the planet.
          </h2>
          <Link href="/contact" className="btn bg-white text-emerald-800">
            Partner With Us
          </Link>
        </div>
      </section>
    </>
  );
}
