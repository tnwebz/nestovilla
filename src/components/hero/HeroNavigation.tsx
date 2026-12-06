"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, ChevronDown, Menu, X } from "lucide-react";
import { useCms } from "@/context/CmsContext";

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
  const {
    content,
    isAdmin,
    unreadLeadsCount,
    openPasswordModal,
    openLeadsModal,
  } = useCms();
  const [menuOpen, setMenuOpen] = useState(false);
  const [spacesOpen, setSpacesOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>("Home");
  const clickCountRef = useRef(0);
  const clickTimerRef = useRef<number | null>(null);

  const handleLogoTripleClick = (e: React.MouseEvent) => {
    setActiveNav("Home");
    clickCountRef.current += 1;

    if (clickTimerRef.current) {
      window.clearTimeout(clickTimerRef.current);
    }

    if (clickCountRef.current >= 3) {
      e.preventDefault();
      clickCountRef.current = 0;
      openPasswordModal();
      return;
    }

    clickTimerRef.current = window.setTimeout(() => {
      clickCountRef.current = 0;
    }, 1200);
  };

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
        <div className="pointer-events-auto relative mx-auto w-full max-w-6xl xl:max-w-7xl">
          {/* Angled masking tape strip holding the torn-paper navbar */}
          <div
            aria-hidden="true"
            className="masking-tape pointer-events-none absolute -top-2.5 left-[24%] z-30 hidden h-5 w-20 -rotate-[6deg] lg:block"
            style={{
              clipPath:
                "polygon(2% 8%, 98% 2%, 100% 34%, 97% 66%, 99% 96%, 4% 94%, 0% 62%, 3% 30%)",
            }}
          />

          {/* Top-left coral hibiscus & leaves */}
          <img
            src="/images/pattern (1).png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -left-4 -top-3 z-30 hidden h-16 w-16 object-contain mix-blend-multiply sm:block lg:-left-5 lg:-top-4 lg:h-20 lg:w-20"
          />

          {/* Top-right vintage palm illustration */}
          <img
            src="/images/pattern (2).png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-3 -top-3 z-30 hidden h-16 w-14 -rotate-[12deg] object-contain opacity-75 mix-blend-multiply sm:block lg:-right-4 lg:-top-4 lg:h-20 lg:w-16"
          />

          {/* Torn-paper ribbon container */}
          <div
            className="stationery-card relative flex items-center justify-between px-4 py-2.5 text-[#352D25] shadow-[0_12px_30px_rgba(53,45,37,0.14)] sm:px-7 lg:justify-center lg:gap-9 lg:px-10 lg:py-3.5"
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
              className="hidden items-center gap-6 lg:flex xl:gap-7"
            >
              {leftLinks.map((item) => {
                const isActive = activeNav === item.label;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setActiveNav(item.label)}
                    className={`px-4 py-1.5 font-serif-luxury text-sm font-medium tracking-[0.04em] transition-all duration-300 lg:text-base xl:text-[17px] ${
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
                  className={`inline-flex items-center gap-1 px-3 py-1.5 font-serif-luxury text-sm font-medium tracking-[0.04em] transition-colors lg:text-base xl:text-[17px] ${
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
                    <Link
                      href="/#discover-spaces"
                      onClick={() => {
                        setActiveNav("The Spaces");
                        setSpacesOpen(false);
                      }}
                      className="block rounded-sm px-3 py-1.5 font-serif-luxury text-xs tracking-[0.06em] text-[#352D25] transition-colors hover:bg-[#E6D6BC]/45 hover:text-[#42452C]"
                    >
                      All Spaces
                    </Link>
                    {content.discoverSpaces.categories.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/gallery?category=${cat.slug}`}
                        onClick={() => {
                          setActiveNav("The Spaces");
                          setSpacesOpen(false);
                        }}
                        className="block rounded-sm px-3 py-1.5 font-serif-luxury text-xs tracking-[0.06em] text-[#352D25] transition-colors hover:bg-[#E6D6BC]/45 hover:text-[#42452C]"
                      >
                        {cat.title}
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
              onClick={handleLogoTripleClick}
              className="flex shrink-0 items-center justify-center transition-transform duration-300 hover:scale-105"
            >
              <img
                src="/images/logo.png"
                alt="Nestovilla — Embrace our warmth"
                className="h-12 w-12 object-contain sm:h-14 sm:w-14 lg:h-[72px] lg:w-[72px]"
              />
            </Link>

            {/* ================= DESKTOP RIGHT LINKS & CTA ================= */}
            <div className="hidden items-center gap-6 lg:flex xl:gap-7">
              <nav
                aria-label="Primary right navigation"
                className="flex items-center gap-6 xl:gap-7"
              >
                {rightLinks.map((item) => {
                  const isActive = activeNav === item.label;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setActiveNav(item.label)}
                      className={`px-3.5 py-1.5 font-serif-luxury text-sm font-medium tracking-[0.04em] transition-all duration-300 lg:text-base xl:text-[17px] ${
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

              {isAdmin && (
                <button
                  type="button"
                  onClick={openLeadsModal}
                  className="relative inline-flex items-center rounded-md border border-[#42452C]/30 bg-[#FAF5EB] px-3 py-1.5 font-serif-luxury text-xs font-medium tracking-[0.04em] text-[#42452C] shadow-xs transition-colors hover:bg-[#42452C] hover:text-[#FAF5EB]"
                >
                  <span>Leads</span>
                  {unreadLeadsCount > 0 && (
                    <span
                      aria-label={`${unreadLeadsCount} unread leads`}
                      className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-[#FAF5EB]"
                    />
                  )}
                </button>
              )}

              <Link
                href="/#contact"
                onClick={() => setActiveNav("Contact")}
                className="inline-flex items-center gap-2 rounded-md bg-[#42452C] px-5 py-2.5 font-serif-luxury text-xs font-medium tracking-[0.06em] text-[#FAF5EB] shadow-[0_6px_14px_rgba(66,69,44,0.22)] transition-all duration-300 hover:bg-[#A46B43] lg:text-sm"
              >
                <Calendar className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
                <span>Book Your Stay</span>
                <ArrowUpRight className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
              </Link>
            </div>

            {/* ================= MOBILE RIGHT: LEADS (ADMIN) + COMPACT BOOK BUTTON ================= */}
            <div className="flex items-center gap-2 lg:hidden">
              {isAdmin && (
                <button
                  type="button"
                  onClick={openLeadsModal}
                  className="relative inline-flex items-center rounded-md border border-[#42452C]/30 bg-[#FAF5EB] px-2.5 py-1.5 font-serif-luxury text-[11px] font-medium text-[#42452C] shadow-xs"
                >
                  <span>Leads</span>
                  {unreadLeadsCount > 0 && (
                    <span
                      aria-label={`${unreadLeadsCount} unread leads`}
                      className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-[#FAF5EB]"
                    />
                  )}
                </button>
              )}
              <Link
                href="/#contact"
                onClick={() => setActiveNav("Contact")}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#42452C] px-3 py-1.5 font-serif-luxury text-[11px] tracking-[0.06em] text-[#FAF5EB] transition-colors hover:bg-[#A46B43]"
              >
                <span>Book Stay</span>
                <ArrowUpRight className="h-3 w-3 stroke-[1.4]" aria-hidden="true" />
              </Link>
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
