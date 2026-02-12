"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";

const NAV_LINKS = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Incentives", href: "#incentives" },
  { label: "Use Cases", href: "#use-cases" },
  { label: "Metrics", href: "#metrics" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const navClasses = useMemo(
    () =>
      `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-midnight/80 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
          : "bg-transparent"
      }`,
    [scrolled]
  );

  return (
    <nav className={navClasses}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-peach to-peach-deep flex items-center justify-center">
            <span className="text-white font-bold text-sm">P</span>
          </div>
          <span className="text-white font-bold text-xl tracking-tight">
            Proof<span className="text-peach">Feed</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted hover:text-peach-light transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#"
          className="px-5 py-2 rounded-xl text-sm font-bold bg-gradient-to-r from-peach to-peach-deep text-black shadow-[0_0_20px_rgba(255,218,185,0.25)] hover:shadow-[0_0_30px_rgba(255,218,185,0.4)] transition-all duration-300"
        >
          Launch App
        </a>
      </div>
    </nav>
  );
}
