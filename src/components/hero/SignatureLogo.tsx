"use client";

import React from "react";

interface SignatureLogoProps {
  className?: string;
  size?: "sm" | "lg";
  showSubtext?: boolean;
}

/**
 * Clean, high-legibility luxury hospitality wordmark for Nestovilla.
 * Uses `currentColor` and `font-serif-luxury` so it stays crisp over
 * both bright daylight villa footage and warm organic paper surfaces.
 */
export function SignatureLogo({
  className = "",
  size = "lg",
  showSubtext = false,
}: SignatureLogoProps) {
  const titleClasses =
    size === "sm"
      ? "text-lg sm:text-xl tracking-[0.22em]"
      : "text-[2.15rem] tracking-[0.14em] sm:text-6xl sm:tracking-[0.2em] md:text-7xl lg:text-8xl drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)]";

  return (
    <div
      className={`inline-flex flex-col items-center select-none ${className}`}
      aria-label="Nestovilla"
    >
      <span
        className={`font-serif-luxury font-normal uppercase leading-none ${titleClasses}`}
      >
        NESTOVILLA
      </span>

      {size === "lg" && (
        <span className="mt-3 font-serif-luxury text-base font-medium italic tracking-[0.22em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:text-lg md:text-xl">
          embrace our warmth
        </span>
      )}

      {showSubtext && (
        <span className="mt-1.5 text-[9px] font-light uppercase tracking-[0.38em] opacity-85 sm:text-[10px]">
          East Coast Road &middot; Chennai
        </span>
      )}
    </div>
  );
}
