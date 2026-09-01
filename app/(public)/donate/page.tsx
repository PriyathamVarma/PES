import { BookOpen, HandHeart, HeartPulse, Leaf } from "lucide-react";
import DonateContent from "./DonateContent";

const impact = [
  { amount: "₹500",   text: "Can provide educational materials for a child",       icon: BookOpen   },
  { amount: "₹1,000", text: "Can support a woman with livelihood training",          icon: HandHeart  },
  { amount: "₹2,500", text: "Can help provide healthcare support to a family",       icon: HeartPulse },
  { amount: "₹5,000", text: "Can sponsor a community climate skill program",         icon: Leaf       },
];

export default function DonatePage() {
  return (
    <section className="grid min-h-screen bg-stone-50 lg:grid-cols-[1.3fr_0.85fr]">
      {/* Left — bank details + confirmation form */}
      <div>
        {/* Hero band */}
        <div className="relative overflow-hidden bg-emerald-950 px-5 py-16 text-white sm:px-8 lg:px-16">
          <img
            src="https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1400&q=80"
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div className="relative">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-emerald-300">Get Involved</p>
            <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl">Be part of the change.</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">
              Lasting development is built through people who care, contribute and collaborate. Whether you are an individual, organisation, institution or community, there are many ways to work with PES.
            </p>
          </div>
        </div>

        {/* Bank details + notification form */}
        <div className="-mt-8 px-5 pb-16 sm:px-8 lg:px-16">
          <DonateContent />
        </div>
      </div>

      {/* Right — impact sidebar */}
      <aside className="border-l border-stone-200 bg-white px-5 py-14 sm:px-8 lg:px-12">
        <h2 className="font-serif text-3xl font-bold text-stone-950">Your Impact</h2>
        <p className="mt-3 text-sm leading-relaxed text-stone-500">
          Every rupee goes directly towards our programs — no middlemen, no hidden charges.
        </p>

        <div className="mt-8 grid gap-7">
          {impact.map(({ amount, text, icon: Icon }) => (
            <div key={amount} className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <p className="font-serif text-xl font-bold text-stone-950">{amount}</p>
                <p className="mt-1 text-sm leading-6 text-stone-600">{text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tax benefit note */}
        <div className="mt-10 rounded-xl border border-emerald-100 bg-emerald-50 p-5">
          <p className="text-sm font-semibold text-emerald-900">80G Tax Exemption Available</p>
          <p className="mt-1.5 text-xs leading-relaxed text-emerald-700">
            PES is registered under Section 80G of the Income Tax Act. Donations are eligible for tax deduction. A receipt will be provided after verification.
          </p>
        </div>

        {/* Contact */}
        <div className="mt-6 text-sm text-stone-500">
          <p className="font-semibold text-stone-700">Questions about donating?</p>
          <p className="mt-1">
            Email us at{" "}
            <a href="mailto:info@pes.org.in" className="font-semibold text-emerald-700 hover:underline">
              info@pes.org.in
            </a>{" "}
            or call <span className="font-semibold">+91 11 1234 5678</span>
          </p>
        </div>
      </aside>
    </section>
  );
}
