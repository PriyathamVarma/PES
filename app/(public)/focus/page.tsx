import Link from "next/link";
import FocusCard from "@/shared/components/FocusCard";
import PageHero from "@/shared/components/PageHero";
import { focusAreas } from "@/shared/siteData";

export default function FocusPage() {
  return (
    <>
      <PageHero
        title="Our Focus Areas"
        description="We work across key domains that create a ripple effect of positive change in communities and the environment."
        image="https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1600&q=80"
        color="#195d2b"
      />
      <section className="section bg-white">
        <div className="mx-auto grid max-w-6xl gap-8">
          {focusAreas.map((area) => (
            <FocusCard key={area.slug} area={area} variant="wide" />
          ))}
        </div>
      </section>
      <section className="bg-emerald-800 px-5 py-12 text-white sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-xl font-serif text-3xl font-bold">Together, we can create lasting change for people and the planet.</h2>
          <Link href="/contact" className="btn bg-white text-emerald-800">Partner With Us</Link>
        </div>
      </section>
    </>
  );
}
