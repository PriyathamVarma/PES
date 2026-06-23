"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";

const focusLinks = [
  { label: "Women's Empowerment", href: "/focus/womens-empowerment" },
  { label: "Education, Employment & Empowerment", href: "/focus/education" },
  { label: "Nurturing an Equal & Healthy Society", href: "/focus/health" },
  { label: "Combating Climate Change", href: "/focus/climate-change" },
  { label: "Sustainable Development", href: "/focus/sustainable-development" },
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Our Focus", href: "/focus", hasDropdown: true },
  { label: "Impact", href: "/#impact" },
  { label: "Get Involved", href: "/donate" },
  { label: "News", href: "/#stories" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [focusOpen, setFocusOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setFocusOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-white/95 backdrop-blur-sm"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2C7 2 3 7 3 12c0 3 1.5 5.5 3.5 7.5M12 2c5 0 9 5 9 10 0 3-1.5 5.5-3.5 7.5M12 2v20M6.5 19.5C8 17 10 15 12 14c2 1 4 3 5.5 5.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-xl font-bold text-primary tracking-tight">PES</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div key={link.href} className="relative">
                  <button
                    onMouseEnter={() => setFocusOpen(true)}
                    onMouseLeave={() => setFocusOpen(false)}
                    onClick={() => setFocusOpen((v) => !v)}
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      pathname.startsWith("/focus")
                        ? "text-primary"
                        : "text-foreground-body hover:text-primary"
                    }`}
                  >
                    {link.label}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${focusOpen ? "rotate-180" : ""}`} />
                  </button>

                  {focusOpen && (
                    <div
                      onMouseEnter={() => setFocusOpen(true)}
                      onMouseLeave={() => setFocusOpen(false)}
                      className="absolute top-full left-0 mt-1 w-72 bg-white rounded-xl shadow-xl border border-border py-2 z-50"
                    >
                      <Link href="/focus" className="block px-4 py-2 text-sm font-semibold text-primary hover:bg-surface transition-colors">
                        All Focus Areas
                      </Link>
                      <div className="my-1 border-t border-border" />
                      {focusLinks.map((fl) => (
                        <Link
                          key={fl.href}
                          href={fl.href}
                          className="block px-4 py-2 text-sm text-foreground-body hover:bg-surface hover:text-primary transition-colors"
                        >
                          {fl.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? "text-primary"
                      : "text-foreground-body hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* Donate CTA */}
          <div className="hidden lg:block">
            <Link
              href="/donate"
              className="inline-flex items-center px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-hover transition-colors"
            >
              Donate
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2 rounded-lg text-foreground-body hover:bg-surface transition-colors"
            onClick={() => setIsOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-border shadow-lg">
          <div className="px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div key={link.href}>
                  <button
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-foreground-body hover:bg-surface hover:text-primary transition-colors"
                    onClick={() => setFocusOpen((v) => !v)}
                  >
                    {link.label}
                    <ChevronDown className={`w-4 h-4 transition-transform ${focusOpen ? "rotate-180" : ""}`} />
                  </button>
                  {focusOpen && (
                    <div className="ml-4 mt-1 space-y-1 border-l-2 border-border pl-3">
                      <Link href="/focus" className="block py-2 text-sm text-primary font-medium">All Focus Areas</Link>
                      {focusLinks.map((fl) => (
                        <Link key={fl.href} href={fl.href} className="block py-2 text-sm text-foreground-body hover:text-primary">
                          {fl.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block px-3 py-2.5 rounded-lg text-sm font-medium text-foreground-body hover:bg-surface hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
            <div className="pt-2">
              <Link
                href="/donate"
                className="block w-full text-center px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-hover transition-colors"
              >
                Donate
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
