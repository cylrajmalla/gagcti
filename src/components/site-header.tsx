"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { navItems } from "@/data/site-content";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#07090d]/85 shadow-[0_10px_30px_rgba(0,0,0,0.38)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-6 border-b border-white/10">
          <Link
            href="/"
            className="group scene-3d flex items-center gap-3 text-left"
            aria-label="Good As Gold Cyber Technologies Inc. home"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#d7b57a]/35 bg-[#11151c]/90 p-1.5 shadow-[0_0_22px_rgba(215,181,122,0.2)] transition-transform duration-300 group-hover:[transform:perspective(400px)_rotateY(16deg)_scale(1.06)]">
              <Image
                src="/images/brand-emblem.png"
                alt=""
                width={36}
                height={36}
                className="h-7 w-7 object-contain"
              />
            </div>
            <div>
              <div className="text-[0.7rem] font-semibold tracking-[0.32em] text-[#f3efe7]">
                GOOD AS GOLD
              </div>
              <div className="text-[0.52rem] font-medium uppercase tracking-[0.28em] text-[#d7b57a]">
                CYBER TECHNOLOGIES INC.
              </div>
            </div>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    isActive ? "text-[#f2d9a0]" : "text-stone-300 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <span
                      className="gold-line absolute inset-x-0 -bottom-0.5 h-px"
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="btn-gold-3d inline-flex items-center justify-center rounded-full border border-[#d7b57a]/60 bg-[#d7b57a] px-5 py-2.5 text-sm font-semibold text-[#0a0b0d]"
            >
              Start a Conversation
            </Link>
          </div>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-[#d7b57a]/45 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#07090d]/95 backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col px-4 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`border-b border-white/5 py-3 text-sm font-medium ${
                  pathname === item.href ? "text-[#f2d9a0]" : "text-stone-300"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="btn-gold-3d mt-4 inline-flex items-center justify-center rounded-full border border-[#d7b57a]/60 bg-[#d7b57a] px-5 py-2.5 text-sm font-semibold text-[#0a0b0d]"
            >
              Start a Conversation
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
