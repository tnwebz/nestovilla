"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUp } from "lucide-react";
import { NEARBY_ATTRACTIONS } from "@/config/attractions";
import { AttractionCard } from "./AttractionCard";

/**
 * Nearby Attractions Bento Grid Section — Nestovilla ECR
 * - Initially displays 5 featured attractions in a 2 + 3 Bento Grid on desktop
 *   and 1 + 1 + (2-col) + 1 layout on mobile.
 * - "See More Places ↓" smoothly expands the remaining 4 attractions in-place.
 */
export function NearbyAttractionsSection() {
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotion();

  const featuredAttractions = NEARBY_ATTRACTIONS.filter((item) => item.featured);
  const additionalAttractions = NEARBY_ATTRACTIONS.filter(
    (item) => !item.featured
  );

  return (
    <section
      id="nearby-attractions"
      aria-label="Explore the Neighbourhood"
      className="crumpled-paper relative w-full overflow-hidden py-16 text-[#352D25] sm:py-24"
    >
      {/* Subtle outer corner botanical accents */}
      <img
        src="/images/pattern (2).png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 -top-6 z-10 h-44 w-32 rotate-[12deg] object-contain opacity-40 mix-blend-multiply sm:h-56 sm:w-40"
      />
      <img
        src="/images/pattern (2).png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -right-6 z-10 h-44 w-32 -rotate-[10deg] object-contain opacity-40 mix-blend-multiply sm:h-56 sm:w-40"
      />

      <div className="relative z-20 mx-auto max-w-6xl px-5 sm:px-10 lg:px-12">
        {/* ================= HEADER ================= */}
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <div className="flex w-full max-w-sm items-center gap-4">
            <span className="h-px flex-1 bg-[#42452C]/35" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#42452C]">
              EXPLORE THE NEIGHBOURHOOD
            </span>
            <span className="h-px flex-1 bg-[#42452C]/35" aria-hidden="true" />
          </div>

          <h2 className="mt-4 font-handwritten text-5xl leading-none text-[#42452C] sm:text-6xl lg:text-[4.35rem]">
            A little beyond our nest.
          </h2>

          <p className="mt-4 max-w-xl font-serif-luxury text-sm leading-relaxed text-[#352D25]/85 sm:text-base">
            Discover peaceful beaches, historic landmarks, scenic backwaters and
            unforgettable experiences just beyond Nestovilla.
          </p>
        </div>

        {/* ================= INITIAL 5 FEATURED BENTO GRID ================= */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:mt-12 sm:gap-5 md:grid-cols-6">
          {featuredAttractions.map((attraction, idx) => {
            // Row 1 (0, 1): full-width on mobile, 50% each on desktop
            // Row 2 (2, 3): 2-col on mobile, 33% each on desktop
            // Card 4 (5th): hidden on mobile initially (shown in See More), 33% on desktop
            const gridSpan =
              idx < 2
                ? "col-span-2 md:col-span-3 h-[230px] sm:h-[290px] lg:h-[330px]"
                : idx < 4
                  ? "col-span-1 md:col-span-2 h-[225px] sm:h-[255px] lg:h-[275px]"
                  : "hidden md:block md:col-span-2 h-[220px] sm:h-[255px] lg:h-[275px]";

            return (
              <AttractionCard
                key={attraction.id}
                attraction={attraction}
                index={idx}
                compactMobile={idx === 2 || idx === 3}
                className={gridSpan}
              />
            );
          })}
        </div>

        {/* ================= EXPANDABLE 4 ADDITIONAL ATTRACTIONS ================= */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              id="additional-attractions-grid"
              initial={reduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
              }
              className="overflow-hidden"
            >
              <div className="mt-4 grid grid-cols-2 gap-4 pt-1 sm:mt-5 sm:gap-5 lg:grid-cols-4">
                {featuredAttractions[4] && (
                  <AttractionCard
                    key={`${featuredAttractions[4].id}-mobile`}
                    attraction={featuredAttractions[4]}
                    index={0}
                    compactMobile
                    className="h-[225px] md:hidden"
                  />
                )}
                {additionalAttractions.map((attraction, idx) => (
                  <AttractionCard
                    key={attraction.id}
                    attraction={attraction}
                    index={idx}
                    compactMobile
                    className="h-[225px] sm:h-[255px]"
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ================= SEE MORE / SHOW LESS BUTTON ================= */}
        <div className="mt-9 flex justify-center sm:mt-11">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-controls="additional-attractions-grid"
            className="inline-flex items-center gap-2 rounded-full bg-[#42452C] px-7 py-3 font-serif-luxury text-sm tracking-[0.06em] text-[#FAF5EB] shadow-[0_10px_24px_rgba(66,69,44,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A46B43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42452C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2E8D8]"
          >
            <span>{expanded ? "Show Less" : "See More Places"}</span>
            {expanded ? (
              <ArrowUp className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
            ) : (
              <ArrowDown className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
