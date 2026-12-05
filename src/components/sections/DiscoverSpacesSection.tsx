"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { SpaceCategory } from "@/config/gallery";

function InteriorSketch() {
  return (
    <svg
      viewBox="0 0 80 72"
      fill="none"
      aria-hidden="true"
      className="h-14 w-16 text-[#352D25]/65"
    >
      {/* Floor lamp */}
      <path d="M18 12 H30 L27 24 H21 L18 12 Z" stroke="currentColor" strokeWidth="1.1" />
      <path d="M24 24 V58 M18 58 H30" stroke="currentColor" strokeWidth="1.1" />
      {/* Armchair */}
      <path
        d="M38 36 C38 30, 44 28, 52 28 C60 28, 66 30, 66 36 V44 H38 V36 Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <rect x="36" y="42" width="32" height="10" rx="2" stroke="currentColor" strokeWidth="1.1" />
      <path d="M40 52 V58 M64 52 V58" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

function ExteriorPalmSketch() {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className="h-16 w-16 text-[#352D25]/65"
    >
      <path
        d="M36 72 C35 54, 38 36, 42 22"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M42 22 C30 16, 18 20, 12 28 M42 22 C30 10, 20 8, 12 12 M42 22 C54 14, 66 16, 72 24 M42 22 C56 24, 64 34, 66 44 M42 22 C36 28, 28 36, 24 44"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path d="M22 72 H52" stroke="currentColor" strokeWidth="0.9" />
    </svg>
  );
}

function OverallVillaSketch() {
  return (
    <svg
      viewBox="0 0 96 64"
      fill="none"
      aria-hidden="true"
      className="h-14 w-20 text-[#352D25]/65"
    >
      {/* Villa roofline & facade */}
      <path
        d="M18 30 L48 14 L78 30 M24 30 V50 H72 V30"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <rect x="42" y="37" width="12" height="13" stroke="currentColor" strokeWidth="1" />
      <rect x="29" y="35" width="7" height="7" stroke="currentColor" strokeWidth="1" />
      <rect x="60" y="35" width="7" height="7" stroke="currentColor" strokeWidth="1" />
      {/* Foliage & ground */}
      <path d="M8 50 H88" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="15" cy="43" r="5" stroke="currentColor" strokeWidth="1" />
      <circle cx="81" cy="43" r="5" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

interface SpaceCardConfig {
  category: SpaceCategory;
  title: string;
  image: string;
  alt: string;
  cardRotate: string;
  tapePosition: string;
  sketch: React.ReactNode;
}

const RESORT_IMG = (num: number) =>
  `/images/drive-download-20261204T090424Z-1-001/resort-img (${num}).JPG`;

const SPACE_CARDS: SpaceCardConfig[] = [
  {
    category: "interior",
    title: "Interior",
    image: RESORT_IMG(61),
    alt: "Serene sunlit master bedroom suite inside Nestovilla",
    cardRotate: "-rotate-[2.5deg]",
    tapePosition: "left-5 -rotate-[14deg]",
    sketch: <InteriorSketch />,
  },
  {
    category: "exterior",
    title: "Exterior",
    image: RESORT_IMG(1),
    alt: "Cascading stone waterfall and tropical palms at Nestovilla",
    cardRotate: "rotate-0",
    tapePosition: "left-1/2 -translate-x-1/2 rotate-[1deg]",
    sketch: <ExteriorPalmSketch />,
  },
  {
    category: "overall",
    title: "Overall",
    image: RESORT_IMG(35),
    alt: "Complete architectural elevation and lawn of Nestovilla",
    cardRotate: "rotate-[2.5deg]",
    tapePosition: "right-5 rotate-[14deg]",
    sketch: <OverallVillaSketch />,
  },
];

/**
 * Scrapbook "Discover the Spaces" Section
 * Positioned directly after About Us, linking each category to `/gallery?category=...`.
 */
export function DiscoverSpacesSection() {
  return (
    <section
      id="discover-spaces"
      aria-label="Discover the Spaces"
      className="crumpled-paper relative w-full overflow-hidden py-20 text-[#352D25] sm:py-28 lg:py-32"
    >
      {/* Top-left vintage palm illustration */}
      <img
        src="/images/pattern (2).png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 -top-6 z-10 h-44 w-32 rotate-[12deg] object-contain opacity-45 mix-blend-multiply sm:h-56 sm:w-40"
      />

      {/* Bottom-right vintage palm illustration */}
      <img
        src="/images/pattern (2).png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -right-6 z-10 h-44 w-32 -rotate-[10deg] object-contain opacity-50 mix-blend-multiply sm:h-56 sm:w-40"
      />

      <div className="relative z-20 mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
        {/* ================= HEADER ================= */}
        <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
          {/* "EXPLORE NESTOVILLA" taped label flanked by hairlines */}
          <div className="flex w-full max-w-sm items-center gap-4">
            <span className="h-px flex-1 bg-[#42452C]/35" aria-hidden="true" />
            <span className="masking-tape px-5 py-1 font-serif-luxury text-[11px] font-medium uppercase tracking-[0.24em] text-[#352D25]">
              EXPLORE NESTOVILLA
            </span>
            <span className="h-px flex-1 bg-[#42452C]/35" aria-hidden="true" />
          </div>

          {/* Handwritten heading + celebratory ticks + underline */}
          <div className="relative mt-4">
            <h2 className="font-handwritten text-5xl leading-none text-[#42452C] sm:text-6xl lg:text-[4.5rem]">
              Discover the Spaces
            </h2>

            <svg
              viewBox="0 0 36 32"
              fill="none"
              aria-hidden="true"
              className="absolute -right-8 -top-1 hidden h-7 w-8 text-[#42452C] sm:block"
            >
              <path
                d="M4 16 L12 6 M14 20 L26 14 M18 28 L30 27"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </svg>

            <svg
              viewBox="0 0 280 18"
              fill="none"
              aria-hidden="true"
              className="mx-auto mt-1 h-3.5 w-56 text-[#42452C]/80 sm:w-72"
            >
              <path
                d="M6 12 C95 4, 185 4, 274 11"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Floating botanical sprig near right of header */}
          <svg
            viewBox="0 0 70 70"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 top-20 hidden h-16 w-16 text-[#858A53]/80 md:block"
          >
            <path d="M10 60 C26 42, 42 26, 56 12" stroke="#42452C" strokeWidth="1.4" />
            <ellipse cx="26" cy="40" rx="8" ry="3.5" transform="rotate(-40 26 40)" fill="currentColor" />
            <ellipse cx="38" cy="34" rx="8" ry="3.5" transform="rotate(20 38 34)" fill="currentColor" />
            <ellipse cx="44" cy="20" rx="7" ry="3.5" transform="rotate(-35 44 20)" fill="currentColor" />
          </svg>

          <p className="mt-5 max-w-xl font-serif-luxury text-base leading-relaxed text-[#352D25] sm:text-lg">
            Take a closer look at the villa, from its serene interiors to the
            inviting exteriors and the complete experience of Nestovilla.
          </p>
        </div>

        {/* ================= 3 TORN-PAPER CATEGORY CARDS ================= */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-10">
          {SPACE_CARDS.map((card) => (
            <article
              key={card.category}
              className={`stationery-card group relative mx-auto w-full max-w-[340px] pb-7 pt-2.5 px-2.5 shadow-[0_18px_40px_rgba(53,45,37,0.16)] transition-transform duration-500 hover:-translate-y-1.5 ${card.cardRotate}`}
              style={{
                clipPath:
                  "polygon(0% 1%, 15% 0%, 36% 1.2%, 58% 0%, 80% 1.2%, 100% 0.4%, 99% 28%, 100% 62%, 98.8% 99%, 76% 98.2%, 50% 100%, 24% 98.4%, 0% 99.6%, 1% 66%, 0% 34%)",
              }}
            >
              {/* Masking tape strip */}
              <div
                aria-hidden="true"
                className={`masking-tape pointer-events-none absolute -top-3 z-30 h-7 w-24 ${card.tapePosition}`}
                style={{
                  clipPath:
                    "polygon(2% 8%, 98% 2%, 100% 34%, 97% 66%, 99% 96%, 4% 94%, 0% 62%, 3% 30%)",
                }}
              />

              {/* Photo with torn paper bottom overlap */}
              <div className="relative h-56 w-full overflow-hidden bg-[#E6D6BC] sm:h-60">
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Torn cream paper wave overlapping the bottom edge of the photo */}
                <svg
                  viewBox="0 0 320 26"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-px inset-x-0 h-5 w-full text-[#FAF5EB]"
                >
                  <path
                    d="M0 14 L18 6 L36 16 L58 8 L78 15 L102 5 L126 16 L152 7 L176 15 L202 6 L228 15 L254 8 L280 16 L302 7 L320 14 V26 H0 Z"
                    fill="currentColor"
                  />
                </svg>
              </div>

              {/* Card footer: Pen-and-ink sketch + Handwritten title + Explore More CTA */}
              <div className="relative flex items-end justify-between px-3 pt-2">
                <div className="shrink-0 opacity-85">{card.sketch}</div>

                <div className="flex flex-1 flex-col items-center text-center">
                  <h3 className="font-handwritten text-4xl leading-none text-[#42452C]">
                    {card.title}
                  </h3>
                  <svg
                    viewBox="0 0 90 10"
                    fill="none"
                    aria-hidden="true"
                    className="mt-0.5 h-2 w-16 text-[#858A53]/70"
                  >
                    <path
                      d="M4 6 Q45 2 86 6"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>

                  <Link
                    href={`/gallery?category=${card.category}`}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-[#42452C] px-5 py-2 font-serif-luxury text-xs tracking-[0.06em] text-[#FAF5EB] shadow-[0_6px_14px_rgba(66,69,44,0.22)] transition-all duration-300 hover:bg-[#A46B43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42452C]"
                  >
                    <span>Explore More</span>
                    <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
