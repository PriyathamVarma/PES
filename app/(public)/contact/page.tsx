import { Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/shared/components/ContactForm";
import PageHero from "@/shared/components/PageHero";

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Get in Touch"
        description="We’d love to hear from you. Reach out for partnerships, programs, volunteering or any other information."
        image="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1600&q=80"
        color="#064224"
      />

      <section className="section bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          <InfoCard icon={MapPin} title="Visit Us" lines={["PES Office", "123 Community Road", "New Delhi - 110016"]} />
          <InfoCard icon={Phone} title="Call Us" lines={["+91 11 1234 5678", "+91 98765 43210", "Mon - Fri, 9:30 AM - 6:00 PM"]} />
          <InfoCard icon={Mail} title="Email Us" lines={["info@pes.org.in", "partnerships@pes.org.in"]} />
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl gap-10 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <h2 className="font-serif text-3xl font-bold text-stone-950">Send Us a Message</h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
          <div className="rounded-2xl bg-stone-50 p-8">
            <h2 className="font-serif text-3xl font-bold text-stone-950">We’d love to partner with you</h2>
            <p className="mt-4 leading-7 text-stone-600">We collaborate with government agencies, CSR partners, foundations, voluntary organizations and individuals.</p>
            <ul className="mt-5 grid gap-2 text-sm font-semibold text-stone-700">
              <li>Government Agencies</li>
              <li>CSR Partners</li>
              <li>Foundations</li>
              <li>Voluntary Organizations</li>
              <li>Individuals</li>
            </ul>
            <button className="btn mt-7 border border-emerald-200 bg-white text-emerald-700">Partner With Us</button>
            <div className="mt-8 h-56 overflow-hidden rounded-2xl bg-emerald-100">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1000&q=80"
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function InfoCard({ icon: Icon, title, lines }: { icon: typeof MapPin; title: string; lines: string[] }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-7 shadow-sm">
      <Icon className="h-9 w-9 text-emerald-700" />
      <h2 className="mt-5 font-serif text-xl font-bold text-stone-950">{title}</h2>
      <div className="mt-3 grid gap-1 text-sm leading-6 text-stone-600">
        {lines.map((line) => <span key={line}>{line}</span>)}
      </div>
    </div>
  );
}
