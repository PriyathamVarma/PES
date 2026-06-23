"use client";

import Link from "next/link";
import { Facebook, Twitter, Instagram, Youtube, Linkedin, Mail, Phone, MapPin } from "lucide-react";

const aboutLinks = [
  { label: "Our Story", href: "/about" },
  { label: "Mission & Vision", href: "/about#mission" },
  { label: "Leadership Team", href: "/about#team" },
  { label: "Our Journey", href: "/about#journey" },
];

const workLinks = [
  { label: "Focus Areas", href: "/focus" },
  { label: "Projects", href: "/#stories" },
  { label: "Impact", href: "/#impact" },
  { label: "Partners", href: "/#partners" },
];

const resourceLinks = [
  { label: "Documents & Reports", href: "/documents" },
  { label: "Annual Reports", href: "/documents" },
  { label: "Policies", href: "/documents" },
  { label: "Certifications", href: "/documents" },
];

const involvedLinks = [
  { label: "Donate", href: "/donate" },
  { label: "Volunteer", href: "/contact" },
  { label: "Partner With Us", href: "/contact" },
  { label: "CSR Collaboration", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      {/* Newsletter bar */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-lg font-semibold text-white">Stay Updated</h3>
              <p className="text-white/70 text-sm mt-1">
                Subscribe to the latest news, stories, impact updates and more.
              </p>
            </div>
            <form className="flex gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-white/30 transition"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-white text-primary font-semibold text-sm hover:bg-white/90 transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-white" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2C7 2 3 7 3 12c0 3 1.5 5.5 3.5 7.5M12 2c5 0 9 5 9 10 0 3-1.5 5.5-3.5 7.5M12 2v20M6.5 19.5C8 17 10 15 12 14c2 1 4 3 5.5 5.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="text-lg font-bold text-white">PES</span>
            </div>
            <p className="text-white/65 text-xs leading-relaxed mb-4">
              Power of Empowerment & Sustainability — a not-for-profit committed to building an equitable, inclusive and sustainable society.
            </p>
            <div className="flex gap-2.5">
              {[
                { Icon: Facebook, href: "#" },
                { Icon: Twitter, href: "#" },
                { Icon: Instagram, href: "#" },
                { Icon: Youtube, href: "#" },
                { Icon: Linkedin, href: "#" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <Icon className="w-3.5 h-3.5 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">About PES</h4>
            <ul className="space-y-2.5">
              {aboutLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/65 text-sm hover:text-white transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Our Work</h4>
            <ul className="space-y-2.5">
              {workLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/65 text-sm hover:text-white transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2.5">
              {resourceLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/65 text-sm hover:text-white transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Get Involved</h4>
            <ul className="space-y-2.5">
              {involvedLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/65 text-sm hover:text-white transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 space-y-2">
              <a href="tel:+911234567890" className="flex items-center gap-2 text-white/65 text-xs hover:text-white transition-colors">
                <Phone className="w-3 h-3" /> +91 12345 67890
              </a>
              <a href="mailto:info@pes.org" className="flex items-center gap-2 text-white/65 text-xs hover:text-white transition-colors">
                <Mail className="w-3 h-3" /> info@pes.org
              </a>
              <span className="flex items-start gap-2 text-white/65 text-xs">
                <MapPin className="w-3 h-3 mt-0.5 shrink-0" /> 123 Change Street, New Delhi, India 110001
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/50 text-xs">© 2024 PES. All Rights Reserved.</p>
          <div className="flex gap-4">
            <Link href="/documents" className="text-white/50 text-xs hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/documents" className="text-white/50 text-xs hover:text-white transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
