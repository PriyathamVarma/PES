import Link from "next/link";
import { focusDetails, stories } from "@/shared/siteData";
import PageHero from "@/shared/components/PageHero";
import SectionHeader from "@/shared/components/SectionHeader";
import StoryCard from "@/shared/components/StoryCard";

type FocusSlug = keyof typeof focusDetails;

export default function FocusDetailPage({ slug }: { slug: FocusSlug }) {
  const detail = focusDetails[slug];

  return (
    <>
      <PageHero
        title={detail.title}
        eyebrow={detail.eyebrow}
        description={detail.description}
        image={detail.heroImage}
        cta={detail.cta}
        color={detail.color}
      />

      <section className="section">
        <SectionHeader title="Our Approach" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {detail.approach.map(({ label, icon: Icon }) => (
            <div key={label} className="text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl" style={{ backgroundColor: detail.soft, color: detail.color }}>
                <Icon className="h-8 w-8" />
              </div>
              <p className="mt-4 font-bold text-stone-900">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8">
        <div className="mx-auto max-w-7xl rounded-2xl p-8 md:p-10" style={{ backgroundColor: detail.soft }}>
          <SectionHeader title="Our Impact" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {detail.impact.map((item) => (
              <div key={item.label} className="border-stone-300/70 text-center lg:border-r lg:last:border-r-0">
                <p className="font-serif text-4xl font-bold" style={{ color: detail.color }}>{item.value}</p>
                <p className="mt-2 text-sm font-bold text-stone-700">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeader title="Success Stories" align="left" />
          <Link href="/#stories" className="text-sm font-bold text-emerald-700">View All Stories →</Link>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {detail.stories.map((title, index) => (
            <StoryCard key={title} title={title} image={stories[index]?.image || stories[0].image} href="/#stories" />
          ))}
        </div>
      </section>

      <section className="bg-stone-50 px-5 py-14 sm:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="font-serif text-3xl font-bold text-stone-950">How You Can Help</h2>
            <p className="mt-4 max-w-md leading-7 text-stone-600">{detail.help}</p>
            <Link href="/donate" className="btn mt-7 inline-flex text-white" style={{ backgroundColor: detail.color }}>
              Donate Now
            </Link>
          </div>
          <img src={detail.heroImage} alt="" className="h-72 w-full rounded-2xl object-cover shadow-lg" />
        </div>
      </section>
    </>
  );
}
