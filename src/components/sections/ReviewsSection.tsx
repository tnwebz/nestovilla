"use client";

import React from "react";
import { ArrowRight, Star } from "lucide-react";
import { Marquee } from "@/components/ui/marquee";

interface GuestReview {
  id: string;
  name: string;
  initials: string;
  source: string;
  body: string;
  featuredPhoto?: string;
  hasHeart?: boolean;
}

const RESORT_IMG = (num: number) =>
  `/images/drive-download-20261204T090424Z-1-001/resort-img (${num}).JPG`;

const GUEST_REVIEWS: GuestReview[] = [
  {
    id: "rev-1",
    name: "Ananya R.",
    initials: "AR",
    source: "on Google",
    body: "A beautiful villa on ECR! Spacious, spotless and perfect for a relaxing getaway with family.",
  },
  {
    id: "rev-2",
    name: "Vikram K.",
    initials: "VK",
    source: "on Google",
    body: "The ambience, privacy and location are amazing. It truly feels like a home away from home.",
    featuredPhoto: RESORT_IMG(10),
    hasHeart: true,
  },
  {
    id: "rev-3",
    name: "Sowmya M.",
    initials: "SM",
    source: "on Google",
    body: "Loved the stay! Great service, peaceful surroundings and very well maintained.",
  },
  {
    id: "rev-4",
    name: "Rohan S.",
    initials: "RS",
    source: "on Google",
    body: "Waking up to the sea breeze and enjoying the stone waterfall courtyard was unforgettable.",
    featuredPhoto: RESORT_IMG(52),
    hasHeart: true,
  },
  {
    id: "rev-5",
    name: "Meera N.",
    initials: "MN",
    source: "on Google",
    body: "Warmest hospitality on East Coast Road. Every corner of the villa feels thoughtfully curated.",
  },
];

function GoogleGIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function LaurelStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      {/* Left laurel arc */}
      <svg
        viewBox="0 0 24 44"
        fill="none"
        aria-hidden="true"
        className="h-9 w-5 text-[#858A53]/75"
      >
        <path
          d="M18 40 C8 30, 8 14, 18 4"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {[10, 18, 26, 34].map((y) => (
          <ellipse
            key={y}
            cx="9"
            cy={y}
            rx="3.5"
            ry="1.6"
            transform={`rotate(-25 9 ${y})`}
            fill="currentColor"
          />
        ))}
      </svg>

      <div className="text-center leading-tight">
        <p className="font-serif-luxury text-base font-semibold text-[#352D25]">
          {value}
        </p>
        <p className="font-serif-luxury text-[11px] text-[#352D25]/80">
          {label}
        </p>
      </div>

      {/* Right laurel arc */}
      <svg
        viewBox="0 0 24 44"
        fill="none"
        aria-hidden="true"
        className="h-9 w-5 -scale-x-100 text-[#858A53]/75"
      >
        <path
          d="M18 40 C8 30, 8 14, 18 4"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {[10, 18, 26, 34].map((y) => (
          <ellipse
            key={y}
            cx="9"
            cy={y}
            rx="3.5"
            ry="1.6"
            transform={`rotate(-25 9 ${y})`}
            fill="currentColor"
          />
        ))}
      </svg>
    </div>
  );
}

function ScrapbookReviewCard({ review }: { review: GuestReview }) {
  const isFeatured = Boolean(review.featuredPhoto);

  return (
    <article
      className={`stationery-card relative shrink-0 px-6 pb-7 pt-7 shadow-[0_14px_32px_rgba(53,45,37,0.12)] ${
        isFeatured ? "w-[410px] sm:w-[460px]" : "w-[310px] sm:w-[340px]"
      }`}
      style={{
        clipPath:
          "polygon(0% 1.5%, 14% 0%, 34% 1.8%, 56% 0%, 78% 1.6%, 100% 0.5%, 99% 30%, 100% 65%, 98.5% 99%, 75% 98%, 50% 100%, 22% 98.2%, 0% 99.5%, 1% 64%, 0% 30%)",
      }}
    >
      {/* Masking tape strip */}
      <div
        aria-hidden="true"
        className={`masking-tape pointer-events-none absolute -top-3 z-20 h-6 w-20 ${
          isFeatured ? "left-12 -rotate-[4deg]" : "right-8 rotate-[2deg]"
        }`}
      />

      {/* Optional hand-drawn olive heart */}
      {review.hasHeart && (
        <svg
          viewBox="0 0 32 30"
          fill="none"
          aria-hidden="true"
          className="absolute right-6 top-5 h-6 w-6 text-[#42452C]/75"
        >
          <path
            d="M16 26 C8 19, 3 14, 5 8 C7 3, 13 4, 16 9 C19 4, 25 3, 27 8 C29 14, 24 19, 16 26 Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      )}

      <div className={isFeatured ? "flex items-center gap-5" : ""}>
        {/* Optional tilted polaroid photo inside featured review */}
        {review.featuredPhoto && (
          <div className="relative hidden h-40 w-32 shrink-0 -rotate-[3deg] bg-[#FAF5EB] p-1.5 shadow-[0_8px_20px_rgba(53,45,37,0.18)] sm:block">
            <div className="masking-tape absolute -top-2.5 left-1/2 z-10 h-4 w-14 -translate-x-1/2" />
            <img
              src={review.featuredPhoto}
              alt="Guest stay at Nestovilla"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        )}

        <div className="flex-1">
          {/* Avatar Monogram + Name + Google badge */}
          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E6D6BC] bg-[#42452C] font-serif-luxury text-xs font-medium tracking-[0.08em] text-[#FAF5EB]"
            >
              {review.initials}
            </div>
            <div>
              <p className="font-serif-luxury text-sm font-semibold text-[#352D25]">
                {review.name}
              </p>
              <div className="flex items-center gap-1.5 text-[11px] text-[#352D25]/70">
                <GoogleGIcon className="h-3 w-3" />
                <span>{review.source}</span>
              </div>
            </div>
          </div>

          {/* 5 Golden Stars */}
          <div className="mt-3 flex items-center gap-0.5 text-[#E5A93B]">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-3.5 w-3.5 fill-current"
                aria-hidden="true"
              />
            ))}
          </div>

          {/* Quote body */}
          <p className="mt-3 font-serif-luxury text-sm leading-relaxed text-[#352D25]">
            <span className="mr-1 font-serif text-lg text-[#858A53]">
              &ldquo;
            </span>
            {review.body}
            <span className="ml-1 font-serif text-lg text-[#858A53]">
              &rdquo;
            </span>
          </p>
        </div>
      </div>
    </article>
  );
}

/**
 * Handcrafted Scrapbook "Guest Reviews" Section with Infinite Marquee
 * Placed directly before the Contact section.
 */
export function ReviewsSection() {
  return (
    <section
      id="reviews"
      aria-label="Guest Reviews"
      className="crumpled-paper relative w-full overflow-hidden py-20 text-[#352D25] sm:py-28 lg:py-32"
    >
      {/* Top-left botanical leaves */}
      <svg
        viewBox="0 0 180 180"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -left-4 -top-4 z-10 h-36 w-36 text-[#858A53]/70 sm:h-48 sm:w-48"
      >
        <path
          d="M10 10 C45 48, 82 88, 118 126"
          stroke="#42452C"
          strokeWidth="2"
        />
        <path
          d="M32 32 C16 42, 12 58, 22 70 C36 62, 42 46, 32 32 Z"
          fill="currentColor"
        />
        <path
          d="M52 54 C68 42, 86 44, 96 58 C82 68, 64 66, 52 54 Z"
          fill="#42452C"
          opacity="0.85"
        />
        <path
          d="M68 72 C50 84, 46 104, 58 116 C72 106, 78 88, 68 72 Z"
          fill="currentColor"
        />
      </svg>

      {/* Top-right pen-and-ink perched bird */}
      <svg
        viewBox="0 0 120 90"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-8 z-10 hidden h-20 w-24 text-[#42452C]/70 sm:block"
      >
        <path d="M6 68 Q54 62 114 70" stroke="currentColor" strokeWidth="1.2" />
        <path
          d="M52 52 C48 36, 58 24, 70 24 C78 24, 82 32, 80 42 C78 52, 66 58, 52 52 Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M80 30 L88 28 L81 34"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M52 48 L30 56 L46 54"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M60 55 L58 65 M68 55 L68 65"
          stroke="currentColor"
          strokeWidth="1.1"
        />
      </svg>

      {/* Bottom-left coral hibiscus */}
      <svg
        viewBox="0 0 150 150"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-4 -left-4 z-20 h-28 w-28 drop-shadow-[0_8px_14px_rgba(53,45,37,0.16)] sm:h-36 sm:w-36"
      >
        <path
          d="M58 84 C36 74, 18 82, 8 98 C28 104, 48 96, 58 84 Z"
          fill="#858A53"
        />
        <path
          d="M74 92 C70 114, 78 132, 94 140 C98 120, 90 104, 74 92 Z"
          fill="#42452C"
          opacity="0.85"
        />
        <path
          d="M66 64 C46 46, 48 26, 66 26 C82 26, 84 46, 66 64 Z"
          fill="#E07D60"
        />
        <path
          d="M66 64 C38 60, 28 40, 42 28 C56 20, 64 44, 66 64 Z"
          fill="#EA9378"
        />
        <path
          d="M66 64 C40 74, 36 94, 52 98 C68 100, 70 82, 66 64 Z"
          fill="#D66D52"
        />
        <path
          d="M66 64 C80 84, 102 82, 102 64 C102 48, 84 48, 66 64 Z"
          fill="#EA9378"
        />
        <circle cx="66" cy="62" r="5.5" fill="#A46B43" />
      </svg>

      {/* Bottom-right palm frond */}
      <svg
        viewBox="0 0 160 140"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-4 -right-4 z-10 h-28 w-32 text-[#858A53]/75 sm:h-36 sm:w-44"
      >
        <path
          d="M150 130 C115 100, 75 75, 25 65 M138 118 C100 105, 65 104, 28 114 M126 108 C92 78, 62 56, 30 42"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>

      {/* ================= HEADER & GOOGLE SUMMARY BAR ================= */}
      <div className="relative z-20 mx-auto max-w-5xl px-6 sm:px-10">
        <div className="flex flex-col items-center text-center">
          <div className="flex w-full max-w-sm items-center gap-4">
            <span className="h-px flex-1 bg-[#42452C]/35" aria-hidden="true" />
            <span className="masking-tape px-5 py-1 font-serif-luxury text-[11px] font-medium uppercase tracking-[0.24em] text-[#352D25]">
              GUEST REVIEWS
            </span>
            <span className="h-px flex-1 bg-[#42452C]/35" aria-hidden="true" />
          </div>

          <div className="relative mt-4">
            <h2 className="font-handwritten text-5xl leading-none text-[#42452C] sm:text-6xl lg:text-[4.5rem]">
              What Our Guests Say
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
          </div>

          <p className="mt-3 font-serif-luxury text-base text-[#352D25] sm:text-lg">
            Real experiences from our guests and on Google.
          </p>
        </div>

        {/* Torn-paper Google Reviews Summary Banner */}
        <div
          className="stationery-card mx-auto mt-8 flex flex-col items-center justify-between gap-5 px-6 py-4 shadow-[0_12px_28px_rgba(53,45,37,0.1)] lg:flex-row lg:px-8"
          style={{
            clipPath:
              "polygon(0% 3%, 18% 0%, 42% 4%, 68% 0%, 92% 3%, 100% 1%, 99% 52%, 100% 97%, 80% 99%, 55% 96%, 28% 100%, 4% 96%, 0% 99%, 1% 48%)",
          }}
        >
          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-2">
              <GoogleGIcon className="h-6 w-6" />
              <span className="font-serif-luxury text-lg font-medium text-[#352D25]">
                Google Reviews
              </span>
            </div>
            <span className="hidden h-6 w-px bg-[#42452C]/25 sm:block" />
            <div className="flex items-center gap-2.5">
              <span className="font-serif-luxury text-3xl font-semibold text-[#352D25]">
                4.8
              </span>
              <div>
                <div className="flex items-center gap-0.5 text-[#E5A93B]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-[11px] text-[#352D25]/75">(320+ Reviews)</p>
              </div>
            </div>
          </div>

          <div className="hidden h-8 w-px bg-[#42452C]/20 lg:block" />

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            <LaurelStat value="100+" label="Happy Guests" />
            <LaurelStat value="98%" label="Recommend Us" />
            <LaurelStat value="5★" label="Guest Experience" />
          </div>
        </div>
      </div>

      {/* ================= MARQUEE OF SCRAPBOOK REVIEW CARDS ================= */}
      <div className="relative z-20 mt-12 w-full">
        <Marquee pauseOnHover className="[--duration:38s] [--gap:1.75rem]">
          {GUEST_REVIEWS.map((review) => (
            <ScrapbookReviewCard key={review.id} review={review} />
          ))}
        </Marquee>

        {/* Subtle warm-beige edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-30 w-16 bg-gradient-to-r from-[#F2E8D8] to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-30 w-16 bg-gradient-to-l from-[#F2E8D8] to-transparent sm:w-28" />
      </div>

      {/* Bottom CTA */}
      <div className="relative z-20 mt-10 flex justify-center">
        <a
          href="#contact"
          className="inline-flex items-center gap-2.5 rounded-lg bg-[#42452C] px-7 py-3 font-serif-luxury text-sm tracking-[0.06em] text-[#FAF5EB] shadow-[0_10px_24px_rgba(66,69,44,0.22)] transition-all duration-300 hover:bg-[#A46B43] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42452C]"
        >
          <span>Read More Reviews</span>
          <ArrowRight className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
