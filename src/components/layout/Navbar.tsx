"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { gym, navLinks } from "@/data/gym";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.sectionId))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const linkClasses = (sectionId: string) =>
    `relative inline-flex min-h-11 items-center text-sm font-semibold uppercase tracking-wider transition-colors duration-200 hover:text-accent-light ${
      activeSection === sectionId ? "text-accent-light" : "text-white"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-line bg-iron/95"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          aria-label={`${gym.name} — back to home`}
          className="flex min-h-11 flex-col justify-center leading-none"
          onClick={() => setMobileOpen(false)}
        >
          <span className="font-display text-2xl tracking-[0.14em] text-white sm:text-3xl">
            IRON <span className="text-accent-light">DISTRICT</span>
          </span>
          <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.42em] text-muted">
            Fitness Club
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.sectionId}
              href={link.href}
              aria-current={activeSection === link.sectionId ? "true" : undefined}
              className={linkClasses(link.sectionId)}
            >
              {link.label}
              <span
                aria-hidden="true"
                className={`absolute right-0 bottom-1.5 left-0 h-0.5 bg-accent transition-transform duration-300 ${
                  activeSection === link.sectionId ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </a>
          ))}
          <a
            href="#trial"
            className="inline-flex min-h-11 items-center bg-accent px-6 py-2.5 text-sm font-semibold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-accent-dark"
          >
            Join Now
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border border-white/40 text-white transition-colors hover:border-accent hover:text-accent-light lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-iron px-5 pt-2 pb-6 lg:hidden">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.sectionId} className="border-b border-line/60">
                <a
                  href={link.href}
                  aria-current={activeSection === link.sectionId ? "true" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-11 items-center text-sm font-semibold uppercase tracking-wider ${
                    activeSection === link.sectionId ? "text-accent-light" : "text-white"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#trial"
            onClick={() => setMobileOpen(false)}
            className="mt-5 flex min-h-11 items-center justify-center bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white"
          >
            Join Now
          </a>
        </nav>
      )}
    </header>
  );
}
