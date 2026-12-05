"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

/**
 * Reusable textured masking tape strip
 */
function MaskingTape({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`masking-tape pointer-events-none h-7 w-24 sm:h-8 sm:w-28 ${className}`}
      style={{
        clipPath:
          "polygon(2% 8%, 98% 2%, 100% 34%, 97% 66%, 99% 96%, 4% 94%, 0% 62%, 3% 30%)",
      }}
    />
  );
}

/**
 * Reusable torn-edge photo frame with masking tape
 */
function TapedVillaPhoto({
  src,
  alt,
  className = "",
  tapeClassName = "",
}: {
  src: string;
  alt: string;
  className?: string;
  tapeClassName?: string;
}) {
  return (
    <div
      className={`relative bg-[#FAF5EB] p-2 sm:p-2.5 shadow-[0_16px_36px_rgba(53,45,37,0.18)] ${className}`}
    >
      <MaskingTape
        className={`absolute -top-3.5 left-1/2 z-20 -translate-x-1/2 ${tapeClassName}`}
      />
      <div className="relative h-full w-full overflow-hidden bg-[#E6D6BC]">
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    </div>
  );
}

/**
 * Vintage ECR Chennai postage stamp + wavy cancellation lines
 */
function EcrLocationStamp({ className = "" }: { className?: string }) {
  return (
    <div
      aria-label="Location stamp: ECR, Chennai"
      className={`pointer-events-none flex items-center ${className}`}
    >
      <div className="relative flex flex-col items-center border border-dashed border-[#42452C]/45 bg-[#FAF5EB] px-2.5 py-2 shadow-[0_6px_16px_rgba(53,45,37,0.14)]">
        {/* Shore Temple / Coastal Pavilion sketch */}
        <svg
          viewBox="0 0 64 52"
          fill="none"
          className="h-10 w-12 text-[#42452C]/80"
          aria-hidden="true"
        >
          <path
            d="M32 6 L24 18 H40 L32 6 Z M20 18 L15 28 H49 L44 18 H20 Z M12 28 H52 V44 H12 V28 Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M27 44 V34 H37 V44 M6 46 Q20 42 34 46 T58 46"
            stroke="currentColor"
            strokeWidth="1.1"
          />
        </svg>
        <span className="mt-1 font-mono text-[8px] font-medium tracking-[0.2em] text-[#42452C]">
          ECR · CHENNAI
        </span>
      </div>

      {/* Wavy postmark cancellation lines */}
      <svg
        viewBox="0 0 70 28"
        fill="none"
        className="-ml-2 h-6 w-14 text-[#42452C]/35"
        aria-hidden="true"
      >
        {[5, 11, 17, 23].map((y) => (
          <path
            key={y}
            d={`M0 ${y} Q12 ${y - 4} 24 ${y} T48 ${y} T70 ${y}`}
            stroke="currentColor"
            strokeWidth="1"
          />
        ))}
      </svg>
    </div>
  );
}

/**
 * Tropical Gouldian finch illustration perched on an olive branch (matching Nestovilla crest)
 */
function TropicalBirdIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none drop-shadow-[0_6px_12px_rgba(53,45,37,0.15)] ${className}`}
      aria-hidden="true"
    >
      {/* Olive twig & leaves */}
      <path
        d="M14 114 C44 102, 82 90, 126 84"
        stroke="#42452C"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M36 105 C26 94, 18 93, 12 100 C20 107, 29 109, 36 105 Z"
        fill="#858A53"
      />
      <path
        d="M78 93 C84 82, 96 79, 105 84 C98 94, 87 96, 78 93 Z"
        fill="#858A53"
      />
      <path
        d="M52 100 C56 111, 66 116, 74 112 C70 102, 60 98, 52 100 Z"
        fill="#42452C"
        opacity="0.85"
      />
      {/* Bird legs */}
      <path
        d="M66 84 L62 97 M76 84 L74 95"
        stroke="#A46B43"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Tail */}
      <path d="M52 72 L24 98 L36 92 L58 78 Z" fill="#3B82A6" />
      {/* Green wing & back */}
      <path
        d="M50 74 C48 52, 66 36, 84 40 C88 54, 82 72, 60 80 Z"
        fill="#858A53"
      />
      {/* Golden yellow belly */}
      <path
        d="M60 80 C72 86, 92 80, 94 64 C84 62, 70 68, 60 80 Z"
        fill="#E5A93B"
      />
      {/* Violet breast */}
      <path
        d="M78 48 C88 50, 96 58, 94 66 C86 68, 78 62, 78 48 Z"
        fill="#7C4D9E"
      />
      {/* Crimson head & turquoise collar */}
      <circle cx="88" cy="36" r="11" fill="#C84638" />
      <path
        d="M77 41 C83 45, 91 45, 96 41"
        stroke="#4FB3C8"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Beak & eye */}
      <path d="M98 33 L109 36 L98 40 Z" fill="#E6D6BC" stroke="#352D25" strokeWidth="0.7" />
      <circle cx="91" cy="34" r="1.8" fill="#352D25" />
    </svg>
  );
}

/**
 * Handcrafted Scrapbook "About Us" Section for Nestovilla (ECR, Chennai)
 * Uses the Warm Organic Luxury palette (#F2E8D8, #FAF5EB, #42452C, #858A53, #A46B43, #352D25, #E6D6BC).
 */
export function AboutUsSection() {
  return (
    <section
      id="about-us"
      aria-label="About Nestovilla"
      className="crumpled-paper relative w-full overflow-hidden py-20 text-[#352D25] sm:py-28 lg:py-32"
    >
      {/* Subtle palm shadow in lower-right corner */}
      <svg
        viewBox="0 0 320 260"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -right-8 h-52 w-64 text-[#352D25]/[0.07] sm:h-72 sm:w-80"
      >
        <path
          d="M280 250 C240 190, 190 140, 110 100 M240 200 C180 185, 130 195, 80 220 M215 170 C150 145, 95 140, 40 155 M190 145 C135 105, 85 85, 25 85 M160 125 C120 75, 90 45, 55 15"
          stroke="currentColor"
          strokeWidth="16"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 sm:px-10 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* ================= LEFT & CENTER SCRAPBOOK COLLAGE ================= */}
        <div className="relative mx-auto h-[470px] w-full max-w-[560px] sm:h-[540px] lg:col-span-7 lg:h-[580px] lg:max-w-none">
          {/* Tropical palm leaves peeking from left edge */}
          <svg
            viewBox="0 0 120 200"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -left-6 top-28 z-0 h-44 w-28 text-[#858A53]/55 sm:-left-8 sm:top-32 sm:h-52"
          >
            <path
              d="M110 140 C75 115, 45 75, 18 25 M105 142 C65 130, 35 110, 8 82 M108 145 C68 150, 38 148, 6 135 M108 148 C72 168, 42 182, 16 188"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </svg>

          {/* Subtle vintage postcard peeking behind the right edge of center card */}
          <div
            aria-hidden="true"
            className="stationery-card absolute left-[46%] top-[20%] z-10 hidden h-56 w-44 rotate-[7deg] border border-[#E6D6BC] p-4 shadow-[0_12px_28px_rgba(53,45,37,0.12)] sm:block"
          >
            <div className="flex justify-end">
              <div className="h-8 w-7 border border-dashed border-[#A46B43]/50 bg-[#E6D6BC]/35" />
            </div>
            <svg
              viewBox="0 0 100 120"
              fill="none"
              className="mt-4 h-32 w-full text-[#42452C]/45"
            >
              <path
                d="M52 108 C50 78, 54 52, 58 32 M58 32 C42 26, 28 32, 18 42 M58 32 C45 18, 34 14, 22 16 M58 32 C72 22, 86 24, 94 34 M58 32 C72 38, 82 48, 86 60"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Left main taped villa photo (z-30 so it stays clearly visible) */}
          <TapedVillaPhoto
            src="/images/drive-download-20261204T090424Z-1-001/resort-img (28).JPG"
            alt="Nestovilla coastal villa facade and tropical garden on ECR"
            className="absolute left-[0%] top-[8%] z-30 h-[245px] w-[205px] -rotate-[4deg] sm:left-[1%] sm:h-[305px] sm:w-[255px]"
            tapeClassName="-rotate-[2deg]"
          />

          {/* Center torn-paper stationery card with Nestovilla logo & handwritten note */}
          <div
            className="stationery-card absolute left-[41%] top-[3%] z-20 w-[195px] rotate-[1.5deg] px-4 pb-8 pt-7 shadow-[0_18px_40px_rgba(53,45,37,0.16)] sm:left-[42%] sm:w-[240px] sm:px-7 sm:pb-10 sm:pt-9"
            style={{
              clipPath:
                "polygon(0% 1%, 15% 0%, 34% 2%, 55% 0%, 78% 2%, 100% 0%, 99% 25%, 100% 52%, 98% 78%, 100% 99%, 75% 98%, 52% 100%, 28% 98%, 0% 100%, 1% 72%, 0% 44%, 2% 20%)",
            }}
          >
            {/* Frangipani / botanical sprig at top-right */}
            <svg
              viewBox="0 0 80 60"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -top-2 h-14 w-16 text-[#858A53]"
            >
              <path
                d="M15 18 C32 14, 48 20, 62 32"
                stroke="#42452C"
                strokeWidth="1.5"
              />
              <ellipse cx="26" cy="14" rx="9" ry="4" transform="rotate(-18 26 14)" fill="#858A53" />
              <ellipse cx="44" cy="16" rx="10" ry="4" transform="rotate(14 44 16)" fill="#858A53" />
              <circle cx="52" cy="24" r="5" fill="#FAF5EB" stroke="#E6D6BC" />
              <circle cx="52" cy="24" r="2" fill="#E5A93B" />
              <circle cx="62" cy="30" r="4.5" fill="#FAF5EB" stroke="#E6D6BC" />
              <circle cx="62" cy="30" r="1.8" fill="#E5A93B" />
            </svg>

            <div className="text-center">
              <p className="font-serif-luxury text-xl tracking-[0.06em] text-[#42452C] sm:text-2xl">
                NESTOVILLA
              </p>
              <svg
                viewBox="0 0 90 14"
                fill="none"
                aria-hidden="true"
                className="mx-auto -mt-1 h-3 w-20 text-[#858A53]"
              >
                <path
                  d="M8 7 C30 12, 60 12, 82 5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <p className="mt-6 text-center font-handwritten text-2xl leading-snug text-[#42452C] sm:mt-8 sm:text-[1.75rem]">
              Home away
              <br />
              from home
              <br />
              on ECR ♡
            </p>
            <svg
              viewBox="0 0 110 12"
              fill="none"
              aria-hidden="true"
              className="mx-auto mt-1 h-2.5 w-24 text-[#A46B43]/65"
            >
              <path
                d="M6 8 Q55 2 104 7"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Lower-center overlapping lounge photo */}
          <TapedVillaPhoto
            src="/images/drive-download-20261204T090424Z-1-001/resort-img (23).JPG"
            alt="Shaded stone-column veranda at Nestovilla"
            className="absolute bottom-[4%] left-[29%] z-40 h-[185px] w-[225px] rotate-[4.5deg] sm:bottom-[5%] sm:left-[31%] sm:h-[220px] sm:w-[275px]"
            tapeClassName="rotate-[5deg]"
          />

          {/* Lower-left ECR Chennai location stamp */}
          <EcrLocationStamp className="absolute bottom-[13%] left-[1%] z-40 -rotate-[7deg] sm:bottom-[15%] sm:left-[2%]" />

          {/* Tropical finch perched near lower-left of lounge photo */}
          <TropicalBirdIllustration className="absolute bottom-[1%] left-[16%] z-50 h-24 w-28 sm:bottom-[2%] sm:left-[18%] sm:h-28 sm:w-32" />
        </div>

        {/* ================= RIGHT EDITORIAL CONTENT GROUP ================= */}
        <div className="relative z-20 flex flex-col items-start lg:col-span-5 lg:pl-4">
          {/* "ABOUT US" label on masking tape flanked by hairlines */}
          <div className="flex w-full max-w-xs items-center gap-4">
            <span className="h-px flex-1 bg-[#42452C]/35" aria-hidden="true" />
            <span className="masking-tape px-4 py-1 text-[11px] font-medium uppercase tracking-[0.26em] text-[#42452C]">
              ABOUT US
            </span>
            <span className="h-px flex-1 bg-[#42452C]/35" aria-hidden="true" />
          </div>

          {/* Expressive handwritten signature-style heading */}
          <h2 className="mt-6 font-handwritten text-5xl leading-[0.94] text-[#42452C] sm:text-6xl lg:text-[4.25rem]">
            Come, make
            <br />
            yourself at home.
          </h2>

          {/* Hand-drawn olive underline */}
          <svg
            viewBox="0 0 220 18"
            fill="none"
            aria-hidden="true"
            className="mt-1 h-4 w-48 text-[#858A53] sm:w-56"
          >
            <path
              d="M4 13 C68 4, 148 3, 214 9"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>

          {/* Body paragraph with vertical botanical rule */}
          <p className="mt-6 max-w-md border-l-2 border-[#858A53]/65 pl-5 font-serif-luxury text-base leading-relaxed text-[#352D25] sm:text-lg">
            Nestovilla is a private luxury villa on ECR, Chennai, crafted for
            guests who seek privacy, comfort, and the true warmth of coastal
            living.
          </p>

          {/* CTA Button */}
          <a
            href="#top"
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#42452C] px-7 py-3.5 text-sm font-light tracking-[0.06em] text-[#FAF5EB] shadow-[0_10px_24px_rgba(66,69,44,0.22)] transition-all duration-300 hover:bg-[#A46B43] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42452C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2E8D8]"
          >
            <span>Discover our story</span>
            <ArrowRight className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
