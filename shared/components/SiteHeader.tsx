"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Sprout, X } from "lucide-react";
import { useState } from "react";
import { navLinks } from "@/shared/siteData";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-900/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-11 w-11 place-items-center rounded-full bg-emerald-700 text-white shadow-sm">
            <Sprout className="h-6 w-6" />
          </span>
          <span className="leading-none">
            <span className="block text-3xl font-black tracking-wide text-emerald-800">PES</span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">
              Power of Empowerment
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const baseHref = link.href.split("#")[0];
            const active =
              pathname === link.href ||
              (baseHref !== "/" && pathname.startsWith(baseHref));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active ? "bg-emerald-50 text-emerald-800" : "text-stone-700 hover:bg-emerald-50 hover:text-emerald-800"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link className="btn btn-primary px-5 py-2.5 text-sm" href="/donate">
            Donate
          </Link>
        </div>

        <button
          className="rounded-full border border-emerald-100 p-2 text-emerald-900 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-emerald-100 bg-white px-5 py-4 lg:hidden">
          <nav className="mx-auto grid max-w-7xl gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-stone-700 hover:bg-emerald-50"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/donate" className="btn btn-primary mt-2 justify-center" onClick={() => setOpen(false)}>
              Donate
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
