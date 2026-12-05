"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Philosophy", href: "#philosophy" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Process", href: "#process" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#060608]/85 backdrop-blur-xl border-b border-white/[0.08]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Wordmark */}
        <a
          href="#"
          className="group inline-flex items-center gap-3 focus:outline-none"
          aria-label="BuildForME home"
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-[#0C0D10] group-hover:border-[#3B82F6]/60 transition-colors">
            <span className="h-2 w-2 rounded-[2px] bg-[#3B82F6] shadow-[0_0_12px_#3B82F6]" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-white">
            BuildFor<span className="text-[#60A5FA]">ME</span>
          </span>
          <span className="hidden lg:inline-flex items-center gap-1.5 ml-2 pl-3 border-l border-white/10 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Engineering Studio
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-zinc-400 hover:text-white transition-colors tracking-tight"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#build-form"
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-medium text-[#060608] hover:bg-zinc-200 transition-colors"
          >
            Start a project
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-b border-white/10 bg-[#060608]/95 backdrop-blur-xl px-6 py-6 space-y-4">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block text-base text-zinc-300 hover:text-white py-1"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#build-form"
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-[#060608]"
          >
            Tell us what you want to build
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </header>
  );
}
