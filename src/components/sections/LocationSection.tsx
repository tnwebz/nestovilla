"use client";

import React from "react";
import { ArrowRight, ExternalLink, MapPin, Navigation } from "lucide-react";

const MAPS_URL =
  "https://www.google.com/maps?q=12.260393142700195,79.96868896484375&z=17&hl=en";
const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=12.260393142700195,79.96868896484375&z=17&hl=en&output=embed";
const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=12.260393142700195,79.96868896484375";

/**
 * Compact Vintage Travel-Postcard "Location / Find Your Way to Nestovilla" Section
 * Styled as a layered sand-and-cream torn-paper postcard with a taped map inset,
 * terracotta wax-seal postmark, and reduced vertical footprint.
 */
export function LocationSection() {
  return (
    <section
      id="location"
      aria-label="Nestovilla Location"
      className="crumpled-paper-dark relative w-full overflow-hidden border-y border-[#42452C]/15 py-12 text-[#352D25] shadow-[inset_0_10px_24px_rgba(53,45,37,0.07)] sm:py-16"
    >
      {/* Top-left coral hibiscus & leaves */}
      <img
        src="/images/pattern (1).png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-6 top-2 z-10 h-28 w-28 object-contain mix-blend-multiply sm:left-2 sm:top-4 sm:h-36 sm:w-36"
      />

      {/* Bottom-right vintage palm accent */}
      <img
        src="/images/pattern (2).png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -right-6 z-10 h-36 w-28 -rotate-[8deg] object-contain opacity-45 mix-blend-multiply sm:h-44 sm:w-32"
      />

      <div className="relative z-20 mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
        {/* ================= COMPACT HEADER ================= */}
        <div className="mx-auto flex max-w-xl flex-col items-center text-center">
          <div className="flex w-full max-w-xs items-center gap-4">
            <span className="h-px flex-1 bg-[#42452C]/35" aria-hidden="true" />
            <span className="masking-tape px-4 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-[#42452C]">
              LOCATION
            </span>
            <span className="h-px flex-1 bg-[#42452C]/35" aria-hidden="true" />
          </div>

          <h2 className="mt-3 font-handwritten text-4xl leading-none text-[#42452C] sm:text-5xl">
            Find Your Way to Nestovilla
          </h2>

          <p className="mt-2 font-serif-luxury text-sm italic text-[#352D25]/85 sm:text-base">
            School Rd, Karumbakkam, Edaikazhinadu, Tamil Nadu &mdash; your
            private coastal escape awaits.
          </p>
        </div>

        {/* ================= COMPACT LAYERED POSTCARD SPREAD ================= */}
        <div className="relative mx-auto mt-8 w-full">
          {/* Natural sand torn-paper backing sheet tilted slightly */}
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-y-1.5 -rotate-[0.8deg] bg-[#E6D6BC] shadow-[0_14px_34px_rgba(53,45,37,0.14)]"
            style={{
              clipPath:
                "polygon(0% 2%, 14% 0%, 34% 2.5%, 58% 0%, 82% 2%, 100% 0.5%, 99.4% 50%, 100% 98%, 82% 99.5%, 56% 97.5%, 28% 100%, 4% 98%, 0% 99.5%, 0.6% 50%)",
            }}
          />

          {/* Main cream postcard card */}
          <div
            className="stationery-card relative grid grid-cols-1 items-center gap-6 px-6 py-6 shadow-[0_18px_40px_rgba(53,45,37,0.14)] sm:px-8 sm:py-7 md:grid-cols-12 md:gap-7"
            style={{
              clipPath:
                "polygon(0% 1.5%, 16% 0%, 36% 1.8%, 60% 0%, 84% 1.6%, 100% 0.5%, 99.5% 50%, 100% 98.5%, 80% 99.6%, 54% 98%, 26% 100%, 4% 98.4%, 0% 99.5%, 0.5% 50%)",
            }}
          >
            {/* Circular terracotta postmark seal in top-left corner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-5 top-4 hidden h-12 w-12 rotate-[12deg] flex-col items-center justify-center rounded-full border border-dashed border-[#A46B43]/55 font-mono text-[7px] uppercase tracking-[0.12em] text-[#A46B43]/80 md:flex"
            >
              <span>ECR</span>
              <span className="font-semibold">603304</span>
            </div>

            {/* Left Column: Compact Address & Actions */}
            <div className="flex flex-col items-start md:col-span-5">
              <div className="flex items-center gap-2 text-[#A46B43]">
                <MapPin className="h-3.5 w-3.5 stroke-[1.7]" aria-hidden="true" />
                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.24em]">
                  OUR ADDRESS
                </span>
              </div>

              <address className="mt-2.5 border-l-2 border-[#858A53]/65 pl-3.5 not-italic font-serif-luxury text-base leading-relaxed text-[#352D25] sm:text-lg">
                School Rd, Karumbakkam,
                <br />
                Edaikazhinadu, Tamil Nadu 603304
              </address>

              <p className="mt-3 font-handwritten text-xl text-[#42452C] sm:text-2xl">
                A little escape near ECR &#9825;
              </p>

              {/* Compact Action Buttons */}
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#42452C] px-4 py-2 font-serif-luxury text-xs tracking-[0.05em] text-[#FAF5EB] shadow-[0_6px_14px_rgba(66,69,44,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A46B43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42452C]"
                >
                  <Navigation className="h-3 w-3 stroke-[1.6]" aria-hidden="true" />
                  <span>Get Directions</span>
                  <ArrowRight className="h-3 w-3 stroke-[1.5]" aria-hidden="true" />
                </a>

                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#42452C]/40 bg-[#F2E8D8]/75 px-4 py-2 font-serif-luxury text-xs tracking-[0.05em] text-[#352D25] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#42452C] hover:bg-[#FAF5EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42452C]"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="h-3 w-3 stroke-[1.5]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Column: Taped Compact Google Map Inset */}
            <div className="relative md:col-span-7">
              <div
                aria-hidden="true"
                className="masking-tape pointer-events-none absolute -top-2.5 left-1/2 z-20 h-5 w-20 -translate-x-1/2 rotate-[1deg]"
              />
              <div className="overflow-hidden border border-[#E6D6BC] bg-[#F2E8D8] p-1.5 shadow-[0_10px_24px_rgba(53,45,37,0.14)]">
                <iframe
                  title="Nestovilla Location Map — School Rd, Karumbakkam, Edaikazhinadu"
                  src={MAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-[220px] w-full border-0 sm:h-[250px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
