import Link from "next/link";
import PageHero from "@/shared/components/PageHero";
import SectionHeader from "@/shared/components/SectionHeader";
import { leaders, values } from "@/shared/siteData";

export default function AboutPage() {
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
              description="PES was founded to bridge inequities, nurture sustainable systems and help communities take charge of their own futures. For over two decades, our programs have blended grassroots participation with evidence-based planning."
            />
            <p className="mt-5 leading-8 text-stone-600">
              Our interventions are people-centric, measurable and built with local partners so that the impact remains long after a program cycle ends.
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
            <p className="mt-4 leading-8 text-stone-600">To empower individuals and communities by providing opportunities for education, health, livelihoods and sustainable living.</p>
          </div>
          <div className="rounded-2xl border border-emerald-100 bg-white p-9 text-center shadow-sm">
            <h3 className="font-serif text-2xl font-bold text-stone-950">Our Vision</h3>
            <p className="mt-4 leading-8 text-stone-600">A world where every person lives with dignity, equality and opportunity to reach their full potential.</p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <SectionHeader title="Our Core Values" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {values.map(({ label, icon: Icon }) => (
            <div key={label} className="text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
                <Icon className="h-8 w-8" />
              </div>
              <p className="mt-4 font-serif text-lg font-bold text-stone-950">{label}</p>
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
        <div className="mx-auto mt-12 grid max-w-6xl gap-8 md:grid-cols-5">
          {["1998", "2005", "2012", "2018", "2024+"].map((year) => (
            <div key={year} className="text-center">
              <p className="font-serif text-3xl font-bold">{year}</p>
              <p className="mt-2 text-sm text-white/70">Milestone in community development</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-white">
        <SectionHeader title="Leadership Team" />
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {leaders.map((leader) => (
            <div key={leader.name} className="text-center">
              <img src={leader.image} alt="" className="mx-auto h-44 w-44 rounded-2xl object-cover shadow-md" />
              <h3 className="mt-4 font-serif text-xl font-bold text-stone-950">{leader.name}</h3>
              <p className="text-sm font-semibold text-stone-500">{leader.role}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
