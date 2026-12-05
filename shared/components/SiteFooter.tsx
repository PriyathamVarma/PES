"use client";

import Link from "next/link";
import Image from "next/image";
import { FormEvent } from "react";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { siteLogo, siteLogoAlt } from "@/shared/siteBrand";

export default function SiteFooter() {
  const submit = (event: FormEvent) => {
    event.preventDefault();
  };

  return (
    <footer className="bg-[#04381f] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <div className="mb-5">
            <Image
              src={siteLogo}
              alt={siteLogoAlt}
              width={200}
              height={80}
              className="h-20 w-auto object-contain"
              style={{ filter: "drop-shadow(0 0 1px #fff) drop-shadow(0 0 3px rgba(255,255,255,0.9)) drop-shadow(0 0 8px rgba(255,255,255,0.6))" }}
            />
          </div>
          <p className="max-w-sm text-sm leading-7 text-white/70">
            A not-for-profit organization committed to equitable, inclusive and sustainable development across India.
          </p>
          <form className="mt-7 flex max-w-sm overflow-hidden rounded-xl bg-white p-1 shadow-lg" onSubmit={submit}>
            <input
              aria-label="Email address"
              className="min-w-0 flex-1 rounded-lg px-4 text-sm text-stone-900 outline-none"
              placeholder="Enter your email"
              type="email"
            />
            <button className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-bold text-white" type="submit">
              Join
            </button>
          </form>
        </div>

        <FooterColumn title="About PES" links={["Our Story", "Leadership", "Our Team", "Careers"]} href="/about" />
        <FooterColumn title="Our Work" links={["Focus Areas", "Projects", "Impact", "Documents"]} href="/focus" />
        <div>
          <h3 className="font-serif text-xl font-bold">Get Involved</h3>
          <div className="mt-5 grid gap-3 text-sm text-white/70">
            <Link href="/donate" className="hover:text-white">Donate</Link>
            <Link href="/contact" className="hover:text-white">Volunteer</Link>
            <Link href="/contact" className="hover:text-white">Partner With Us</Link>
          </div>
          <div className="mt-7 grid gap-3 text-sm text-white/70">
            <span className="flex gap-2"><Phone className="mt-1 h-4 w-4" /> +91 11 1234 5678</span>
            <span className="flex gap-2"><Mail className="mt-1 h-4 w-4" /> info@pes.org.in</span>
            <span className="flex gap-2"><MapPin className="mt-1 h-4 w-4" /> New Delhi, India</span>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-sm text-white/55 sm:px-8 md:flex-row md:items-center md:justify-between">
          <p>© 2024 PES. All Rights Reserved.</p>
          <div className="flex gap-3">
            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, index) => (
              <a key={index} href="#" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Social link">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links, href }: { title: string; links: string[]; href: string }) {
  return (
    <div>
      <h3 className="font-serif text-xl font-bold">{title}</h3>
      <div className="mt-5 grid gap-3 text-sm text-white/70">
        {links.map((link) => (
          <Link key={link} href={href} className="hover:text-white">
            {link}
          </Link>
        ))}
      </div>
    </div>
  );
}
