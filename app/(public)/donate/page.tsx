import Link from "next/link";
import { BookOpen, HandHeart, HeartPulse, Leaf } from "lucide-react";
import DonateForm from "@/shared/components/DonateForm";

const impact = [
  { amount: "₹500", text: "Can provide educational materials for a child", icon: BookOpen },
  { amount: "₹1,000", text: "Can support a woman with livelihood training", icon: HandHeart },
  { amount: "₹2,500", text: "Can help provide healthcare support to a family", icon: HeartPulse },
  { amount: "₹5,000", text: "Can sponsor a community climate skill program", icon: Leaf },
];

export default function DonatePage() {
  return (
    <section className="grid min-h-[720px] bg-stone-50 lg:grid-cols-[1.45fr_0.9fr]">
      <div>
        <div className="relative overflow-hidden bg-emerald-950 px-5 py-16 text-white sm:px-8 lg:px-16">
          <img
            src="https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1400&q=80"
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div className="relative">
            <h1 className="font-serif text-5xl font-bold leading-tight">Make a Difference Today</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">
              Your contribution helps us empower communities, protect the environment and create a better future.
            </p>
          </div>
        </div>
        <div className="-mt-8 px-5 pb-16 sm:px-8 lg:px-16">
          <DonateForm />
        </div>
      </div>

      <aside className="border-l border-stone-200 bg-white px-5 py-14 sm:px-8 lg:px-12">
        <h2 className="font-serif text-3xl font-bold text-stone-950">Your Impact</h2>
        <div className="mt-8 grid gap-7">
          {impact.map(({ amount, text, icon: Icon }) => (
            <div key={amount} className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-700">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <p className="font-serif text-xl font-bold text-stone-950">{amount}</p>
                <p className="mt-1 text-sm leading-6 text-stone-600">{text}</p>
              </div>
            </div>
          ))}
        </div>
        <Link href="/#stories" className="mt-10 inline-flex font-bold text-emerald-700">
          See more impact stories →
        </Link>
      </aside>
    </section>
  );
}
