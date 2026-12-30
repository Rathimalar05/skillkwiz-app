"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about#about-us", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname?.startsWith(href.split("#")[0]);

  return (
    <header className="w-full fixed top-0 left-0 right-0 z-50 px-0 sm:px-4 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto relative w-full max-w-4xl mx-auto bg-[#00418d] text-white sm:rounded-b-3xl transition-shadow duration-300 ${
          scrolled ? "shadow-xl bg-[#00418d]/95 backdrop-blur-md" : "shadow-lg"
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 h-16 md:h-[72px]">
          {/* SkillKwiz Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648] rounded-lg"
            aria-label="SkillKwiz Home"
          >
            <span className="flex items-center justify-center w-10 h-10 bg-white rounded-xl p-1 shadow-sm shrink-0 transition-transform duration-200 group-hover:scale-105">
              <Image
                src="/images/logo-mark.png"
                alt="SkillKwiz Logo"
                width={94}
                height={69}
                priority
                className="w-full h-full object-contain"
              />
            </span>
            <span className="text-xl font-bold tracking-tight whitespace-nowrap leading-none">
              <span className="text-white">Skill</span>
              <span className="text-[#f73e5d]">Kwiz</span>
            </span>
          </Link>

          {/* Desktop & Tablet Navigation Links */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-4 py-2 text-sm lg:text-base font-medium rounded-full transition-all duration-200 whitespace-nowrap ${
                    active
                      ? "text-[#f6c648] bg-white/10 font-semibold"
                      : "text-white/95 hover:text-[#f6c648] hover:bg-white/5"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-4 right-4 bottom-1 h-0.5 rounded-full bg-gradient-to-r from-[#00a8e8] to-[#f6c648] transition-transform duration-300 origin-left ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648] transition-colors"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Navigation */}
        {isMenuOpen && (
          <div
            id="mobile-nav-menu"
            className="md:hidden border-t border-white/15 bg-[#00418d] sm:rounded-b-3xl px-4 py-3 space-y-1 shadow-xl"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block w-full text-center py-2.5 px-4 rounded-xl text-base font-medium transition-colors ${
                    active
                      ? "bg-white/15 text-[#f6c648] font-semibold"
                      : "text-white hover:bg-white/10 hover:text-[#f6c648]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
}
