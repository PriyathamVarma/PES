import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import FocusCard from "@/shared/components/FocusCard";
import SectionHeader from "@/shared/components/SectionHeader";
import StatBand from "@/shared/components/StatBand";
import StoryCard from "@/shared/components/StoryCard";
import { focusAreas, galleryImages, leaders, stories, values } from "@/shared/siteData";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-stone-950">
        <img
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1800&q=80"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 photo-overlay" />
        <div className="relative grid min-h-[620px] items-center px-5 py-20 sm:px-8 lg:px-16">
          <div className="max-w-2xl text-white">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-white/75">
              Power of Empowerment & Sustainability
            </p>
            <h1 className="font-serif text-5xl font-bold leading-[1.04] drop-shadow-sm sm:text-6xl lg:text-7xl">
              Empowering People. Building Sustainable Futures.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/86">
              We work with communities to enable lasting change through empowerment, education, health and sustainability.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/focus" className="btn btn-primary">
                Explore Our Work <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/donate" className="btn bg-white text-emerald-800">
                Donate Now
              </Link>
            </div>
          </div>
          <Link href="#stories" className="absolute bottom-10 right-8 hidden items-center gap-3 text-sm font-bold text-white md:flex">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-emerald-800">
              <Play className="ml-0.5 h-4 w-4 fill-current" />
            </span>
            Watch Our Story
          </Link>
        </div>
      </section>

      <StatBand />

      <section className="section bg-white">
        <SectionHeader
          title="Our Focus Areas"
          description="Explore the key areas where we create meaningful and sustainable impact."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {focusAreas.map((area) => (
            <FocusCard key={area.slug} area={area} />
          ))}
        </div>
      </section>

      <section className="section bg-stone-50">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
          <div className="overflow-hidden rounded-2xl shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1200&q=80"
              alt=""
              className="h-[420px] w-full object-cover"
            />
          </div>
          <div>
            <SectionHeader
              align="left"
              eyebrow="About PES"
              title="People-centred development for resilient communities"
              description="PES is a not-for-profit organization working at the intersection of inclusion, livelihood, climate resilience and public welfare. Our interventions are designed for long-term community ownership."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {values.slice(0, 4).map(({ label, icon: Icon }) => (
                <div key={label} className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-white p-4 shadow-sm">
                  <Icon className="h-6 w-6 text-emerald-700" />
                  <span className="font-bold text-stone-800">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="stories" className="section bg-white">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeader align="left" title="Stories of Change" description="Real people. Real impact. Real transformation." />
          <Link href="/focus" className="font-bold text-emerald-700">View All Stories →</Link>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {stories.map((story) => (
            <StoryCard key={story.title} {...story} />
          ))}
        </div>
      </section>

      <section className="bg-[#04381f] px-5 py-14 text-white sm:px-8 lg:px-16">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">Be the Change</h2>
            <p className="mt-4 max-w-2xl text-white/75">
              Your support helps us build stronger communities and a more equitable world for all.
            </p>
          </div>
          <Link href="/donate" className="btn bg-white text-emerald-800">
            Support a Cause
          </Link>
        </div>
      </section>

      <section className="section bg-white">
        <SectionHeader title="Impact Gallery" description="A glimpse of the people, places and partnerships that shape PES programs." />
        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {galleryImages.map((image, index) => (
            <img
              key={image}
              src={image}
              alt=""
              className={`h-72 w-full rounded-2xl object-cover shadow-sm ${index === 0 ? "md:col-span-2" : ""}`}
            />
          ))}
        </div>
      </section>

      <section className="section bg-stone-50">
        <SectionHeader title="Leadership Team" description="A mission-led team bringing program, finance and community development expertise together." />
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
