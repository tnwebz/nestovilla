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
      : "text-4xl sm:text-5xl md:text-6xl tracking-[0.22em] drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)]";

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
        <span className="mt-2.5 font-serif-luxury text-xs italic tracking-[0.24em] opacity-90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)] sm:text-sm">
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
