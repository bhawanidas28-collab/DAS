"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#gaming", label: "Gaming" },
  { href: "#videography", label: "Videos" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? "glass border-b border-[var(--border)] py-3" : "py-5 bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <Link
          href="#hero"
          className="font-display font-bold text-xl text-[var(--text-primary)] hover:text-neon-blue dark:hover:text-neon-blue transition-colors"
        >
          PORTFOLIO
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body font-medium text-[var(--text-secondary)] hover:text-neon-blue dark:hover:text-neon-blue transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
        </div>

        <div className="md:hidden flex items-center gap-4">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-[var(--text-primary)]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glass border-b border-[var(--border)] py-4 px-6">
          <div className="flex flex-col gap-4">
            {links.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-body font-medium text-[var(--text-secondary)] hover:text-neon-blue"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
