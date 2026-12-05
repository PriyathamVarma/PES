import Link from "next/link";
import PageHero from "@/shared/components/PageHero";
import SectionHeader from "@/shared/components/SectionHeader";
import { values } from "@/shared/siteData";
import { getPublicLeadership } from "@/lib/leadership";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const leaders = await getPublicLeadership();
  return (
    <>
      <PageHero
        title="About PES"
        eyebrow="Home / About PES"
        image="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1600&q=80"
        color="#064224"
      />

      <section className="section bg-white">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1fr]">
          <img
            src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1200&q=80"
            alt=""
            className="h-[420px] w-full rounded-2xl object-cover shadow-xl"
          />
          <div>
            <SectionHeader
              align="left"
              title="Our Story"
              description="PES began with a simple belief: lasting change happens when communities are empowered to shape their own future. Over the years, Prakriti Environment Society has grown into a development organisation working across communities to address challenges in education, livelihoods, health, women's empowerment, natural resource management and environmental sustainability."
            />
            <p className="mt-5 leading-8 text-stone-600">
              Our journey has been shaped by listening to communities, understanding their realities and building practical solutions with them — often in partnership with government, corporates, institutions and other development organisations. From individual interventions to large-scale development programmes, PES continues to bring together people, partnerships and resources to create change that lasts.
            </p>
            <p className="mt-5 leading-8 text-stone-600">
              Our work is not about doing things for communities. It is about working with them to build the capacity, opportunities and systems they need to move forward.
            </p>
            <Link href="/focus" className="btn btn-primary mt-8">Read More</Link>
          </div>
        </div>
      </section>

      <section className="section border-y border-stone-200 bg-stone-50">
        <SectionHeader title="Our Mission & Vision" />
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-emerald-100 bg-white p-9 text-center shadow-sm">
            <h3 className="font-serif text-2xl font-bold text-stone-950">Our Mission</h3>
            <p className="mt-4 leading-8 text-stone-600">To enhance the quality of human life by developing scalable, replicable and sustainable solutions for education, livelihoods, welfare, empowerment and ecological preservation — in partnership with communities, government and industry.</p>
          </div>
          <div className="rounded-2xl border border-emerald-100 bg-white p-9 text-center shadow-sm">
            <h3 className="font-serif text-2xl font-bold text-stone-950">Our Vision</h3>
            <p className="mt-4 leading-8 text-stone-600">To build a just, inclusive and sustainable society where communities are empowered, opportunities are accessible, and people can live with dignity and purpose.</p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <SectionHeader title="Our Core Values" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {values.map(({ label, description, icon: Icon }) => (
            <div key={label} className="text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
                <Icon className="h-8 w-8" />
              </div>
              <p className="mt-4 font-serif text-lg font-bold text-stone-950">{label}</p>
              <p className="mt-2 text-sm leading-6 text-stone-500">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#073f58] px-5 py-16 text-white sm:px-8 lg:px-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">Our Journey</h2>
          <p className="mt-4 text-base leading-7 text-white/72">
            From local programs to multi-district interventions, PES continues to expand the circle of impact.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { year: "1997", caption: "PES is established" },
            { year: "2000", caption: "Major expansion / first significant programme" },
            { year: "[Year]", caption: "Major government/CSR partnership" },
            { year: "[Year]", caption: "Major cluster/livelihood initiative" },
            { year: "[Year]", caption: "Expansion into new development areas" },
            { year: "Today", caption: "A multi-sector development organisation working across communities and with diverse partners" },
          ].map(({ year, caption }) => (
            <div key={year + caption} className="text-center">
              <p className="font-serif text-3xl font-bold">{year}</p>
              <p className="mt-2 text-sm text-white/70">{caption}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-white">
        <SectionHeader title="Leadership Team" />
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {leaders.map((leader) => (
            <div key={leader.title} className="text-center">
              <img src={leader.image} alt={leader.title} className="mx-auto h-44 w-44 rounded-2xl object-cover shadow-md" />
              <h3 className="mt-4 font-serif text-xl font-bold text-stone-950">{leader.title}</h3>
              {leader.role && <p className="text-sm font-semibold text-stone-500">{leader.role}</p>}
              {leader.description && <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-stone-500">{leader.description}</p>}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
