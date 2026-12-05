"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, ChevronDown, Menu, X } from "lucide-react";

interface HeroNavigationProps {
  onBookNowClick?: () => void;
  onJournalClick?: () => void;
}

/**
 * Warm Organic Luxury Torn-Paper Navigation Header
 * Features the Nestovilla crest (`logo.png`) centered in the torn-paper ribbon,
 * flanked by left/right navigation links, "The Spaces" dropdown, and "Book Your Stay".
 */
export function HeroNavigation({ onBookNowClick }: HeroNavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [spacesOpen, setSpacesOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>("Home");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSpacesOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const leftLinks = [
    { label: "Home", href: "/#top" },
    { label: "About Us", href: "/#about-us" },
  ];

  const rightLinks = [
    { label: "Gallery", href: "/gallery" },
    { label: "Reviews", href: "/#reviews" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <>
      <header
        aria-label="Primary navigation"
        className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-2.5 sm:px-6 sm:pt-3"
      >
        <div className="pointer-events-auto relative mx-auto w-full max-w-5xl">
          {/* Angled masking tape strip holding the torn-paper navbar */}
          <div
            aria-hidden="true"
            className="masking-tape pointer-events-none absolute -top-2.5 left-[24%] z-30 hidden h-5 w-20 -rotate-[6deg] lg:block"
            style={{
              clipPath:
                "polygon(2% 8%, 98% 2%, 100% 34%, 97% 66%, 99% 96%, 4% 94%, 0% 62%, 3% 30%)",
            }}
          />

          {/* Top-left botanical leaves & coral hibiscus */}
          <svg
            viewBox="0 0 90 90"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -left-3 -top-2 z-30 hidden h-16 w-16 drop-shadow-[0_4px_8px_rgba(53,45,37,0.16)] sm:block"
          >
            <path d="M12 10 C22 24, 30 38, 36 52" stroke="#42452C" strokeWidth="1.5" />
            <ellipse cx="26" cy="20" rx="10" ry="4" transform="rotate(-28 26 20)" fill="#858A53" />
            <ellipse cx="38" cy="30" rx="9" ry="3.5" transform="rotate(18 38 30)" fill="#42452C" opacity="0.85" />
            <path d="M22 48 C10 38, 12 24, 24 24 C34 24, 34 38, 22 48 Z" fill="#E07D60" />
            <path d="M22 48 C6 44, 4 30, 14 24 C22 20, 26 36, 22 48 Z" fill="#EA9378" />
            <path d="M22 48 C10 58, 14 70, 26 68 C34 66, 32 54, 22 48 Z" fill="#D66D52" />
            <path d="M22 48 C34 60, 46 56, 44 44 C42 34, 30 36, 22 48 Z" fill="#EA9378" />
            <circle cx="22" cy="46" r="3.5" fill="#A46B43" />
          </svg>

          {/* Top-right botanical leaves */}
          <svg
            viewBox="0 0 80 60"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 -top-2 z-30 hidden h-14 w-16 text-[#858A53]/85 sm:block"
          >
            <path d="M72 6 C54 18, 38 30, 22 42" stroke="#42452C" strokeWidth="1.4" />
            <ellipse cx="48" cy="18" rx="9" ry="3.5" transform="rotate(-32 48 18)" fill="currentColor" />
            <ellipse cx="56" cy="30" rx="9" ry="3.5" transform="rotate(24 56 30)" fill="#42452C" opacity="0.85" />
            <ellipse cx="32" cy="32" rx="8" ry="3.2" transform="rotate(-24 32 32)" fill="currentColor" />
          </svg>

          {/* Torn-paper ribbon container */}
          <div
            className="stationery-card relative flex items-center justify-between px-4 py-2 text-[#352D25] shadow-[0_12px_30px_rgba(53,45,37,0.14)] sm:px-7 lg:justify-center lg:gap-8 lg:px-8"
            style={{
              clipPath:
                "polygon(0% 4%, 8% 0%, 18% 5%, 30% 1%, 44% 5%, 58% 0%, 72% 4%, 86% 1%, 96% 5%, 100% 2%, 99.6% 52%, 100% 95%, 91% 99%, 78% 95%, 64% 99%, 49% 95%, 35% 100%, 20% 95%, 8% 99%, 0% 95%, 0.4% 48%)",
            }}
          >
            {/* ================= MOBILE LEFT: HAMBURGER ================= */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="nestovilla-menu-drawer"
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#42452C] transition-colors hover:bg-[#E6D6BC]/40"
              >
                <Menu className="h-5 w-5 stroke-[1.5]" />
              </button>
            </div>

            {/* ================= DESKTOP LEFT LINKS ================= */}
            <nav
              aria-label="Primary left navigation"
              className="hidden items-center gap-6 lg:flex"
            >
              {leftLinks.map((item) => {
                const isActive = activeNav === item.label;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setActiveNav(item.label)}
                    className={`px-3.5 py-1 font-serif-luxury text-sm tracking-[0.04em] transition-all duration-300 ${
                      isActive
                        ? "rounded-md bg-[#858A53] text-[#FAF5EB] shadow-[0_3px_10px_rgba(66,69,44,0.2)]"
                        : "text-[#352D25] hover:text-[#A46B43]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              {/* "The Spaces" dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setSpacesOpen(true)}
                onMouseLeave={() => setSpacesOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setSpacesOpen((prev) => !prev)}
                  aria-expanded={spacesOpen}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 font-serif-luxury text-sm tracking-[0.04em] transition-colors ${
                    activeNav === "The Spaces"
                      ? "rounded-md bg-[#858A53] text-[#FAF5EB]"
                      : "text-[#352D25] hover:text-[#A46B43]"
                  }`}
                >
                  <span>The Spaces</span>
                  <ChevronDown className="h-3.5 w-3.5 stroke-[1.5]" />
                </button>

                {spacesOpen && (
                  <div className="stationery-card absolute left-0 top-full z-50 mt-2 w-44 border border-[#E6D6BC] p-2 shadow-[0_14px_30px_rgba(53,45,37,0.16)]">
                    {[
                      { label: "All Spaces", href: "/#discover-spaces" },
                      { label: "Interior", href: "/gallery?category=interior" },
                      { label: "Exterior", href: "/gallery?category=exterior" },
                      { label: "Overall", href: "/gallery?category=overall" },
                    ].map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        onClick={() => {
                          setActiveNav("The Spaces");
                          setSpacesOpen(false);
                        }}
                        className="block rounded-sm px-3 py-1.5 font-serif-luxury text-xs tracking-[0.06em] text-[#352D25] transition-colors hover:bg-[#E6D6BC]/45 hover:text-[#42452C]"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </nav>

            {/* ================= CENTERED NESTOVILLA LOGO (`logo.png`) ================= */}
            <Link
              href="/#top"
              aria-label="Nestovilla Home"
              onClick={() => setActiveNav("Home")}
              className="flex shrink-0 items-center justify-center transition-transform duration-300 hover:scale-105"
            >
              <img
                src="/images/logo.png"
                alt="Nestovilla — Embrace our warmth"
                className="h-11 w-11 object-contain sm:h-12 sm:w-12"
              />
            </Link>

            {/* ================= DESKTOP RIGHT LINKS & CTA ================= */}
            <div className="hidden items-center gap-6 lg:flex">
              <nav
                aria-label="Primary right navigation"
                className="flex items-center gap-6"
              >
                {rightLinks.map((item) => {
                  const isActive = activeNav === item.label;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setActiveNav(item.label)}
                      className={`px-3 py-1 font-serif-luxury text-sm tracking-[0.04em] transition-all duration-300 ${
                        isActive
                          ? "rounded-md bg-[#858A53] text-[#FAF5EB] shadow-[0_3px_10px_rgba(66,69,44,0.2)]"
                          : "text-[#352D25] hover:text-[#A46B43]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <span className="h-5 w-px bg-[#E6D6BC]" aria-hidden="true" />

              <button
                type="button"
                onClick={onBookNowClick}
                className="inline-flex items-center gap-2 rounded-md bg-[#42452C] px-4 py-2 font-serif-luxury text-xs tracking-[0.06em] text-[#FAF5EB] shadow-[0_6px_14px_rgba(66,69,44,0.22)] transition-all duration-300 hover:bg-[#A46B43]"
              >
                <Calendar className="h-3.5 w-3.5 stroke-[1.4]" aria-hidden="true" />
                <span>Book Your Stay</span>
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.4]" aria-hidden="true" />
              </button>
            </div>

            {/* ================= MOBILE RIGHT: COMPACT BOOK BUTTON ================= */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={onBookNowClick}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#42452C] px-3 py-1.5 font-serif-luxury text-[11px] tracking-[0.06em] text-[#FAF5EB] transition-colors hover:bg-[#A46B43]"
              >
                <span>Book Stay</span>
                <ArrowUpRight className="h-3 w-3 stroke-[1.4]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile / Full-Screen Editorial Navigation Drawer */}
      {menuOpen && (
        <div
          id="nestovilla-menu-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Villa navigation menu"
          className="crumpled-paper fixed inset-0 z-50 flex flex-col justify-between px-6 py-6 text-[#352D25] sm:px-12 sm:py-10"
        >
          <div className="flex items-center justify-between">
            <img
              src="/images/logo.png"
              alt="Nestovilla Crest"
              className="h-12 w-12 object-contain"
            />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#42452C]/30 text-[#42452C] transition-colors hover:border-[#42452C]"
            >
              <X className="h-4 w-4 stroke-[1.25]" />
            </button>
          </div>

          <nav className="flex flex-col gap-5" aria-label="Villa sections">
            {[
              { label: "Home", href: "/#top" },
              { label: "Views of the Villa", href: "/#villa-views" },
              { label: "About Us", href: "/#about-us" },
              { label: "Discover the Spaces", href: "/#discover-spaces" },
              { label: "Villa Gallery", href: "/gallery" },
              { label: "Guest Reviews", href: "/#reviews" },
              { label: "Contact", href: "/#contact" },
            ].map((item, idx) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => {
                  setActiveNav(item.label);
                  setMenuOpen(false);
                }}
                className="flex items-baseline gap-4 font-handwritten text-4xl text-[#42452C] transition-colors hover:text-[#A46B43]"
              >
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#858A53]">
                  0{idx + 1}
                </span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-between border-t border-[#E6D6BC] pt-5 text-[10px] font-light uppercase tracking-[0.22em] text-[#858A53]">
            <span>Nestovilla · ECR Chennai</span>
            <span>Private Coastal Sanctuary</span>
          </div>
        </div>
      )}
    </>
  );
}
