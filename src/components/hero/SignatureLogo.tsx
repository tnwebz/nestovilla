"use client";

import React from "react";

interface SignatureLogoProps {
  className?: string;
  size?: "sm" | "lg";
  showSubtext?: boolean;
}

/**
 * Custom handwritten signature-style SVG logo for Nestovilla.
 * Uses `currentColor` so it transitions seamlessly between pure white
 * over cinematic footage and warm charcoal (#4A4742) on the white canvas.
 */
export function SignatureLogo({
  className = "",
  size = "lg",
  showSubtext = false,
}: SignatureLogoProps) {
  const dimensions =
    size === "sm"
      ? "w-[116px] sm:w-[132px] h-auto"
      : "w-[220px] sm:w-[270px] md:w-[320px] h-auto";

  return (
    <div
      className={`inline-flex flex-col items-center select-none ${className}`}
      aria-label="Nestovilla"
    >
      <svg
        viewBox="0 0 360 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={dimensions}
        role="img"
        aria-label="Nestovilla signature wordmark"
      >
        {/* Expressive handwritten "N" */}
        <path
          d="M28 72 C34 50, 44 22, 48 16 C50 28, 52 54, 56 68 C64 48, 76 22, 84 14 C80 34, 76 54, 82 64"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Flowing "estovilla" cursive ligature */}
        <path
          d="M82 64 C88 64, 96 56, 98 48 C100 42, 92 40, 88 47 C84 55, 89 65, 99 63 C107 61, 113 52, 116 46 C113 52, 118 62, 111 66 C107 68, 104 65, 107 61 C112 56, 124 46, 130 30 C127 42, 125 56, 129 63 C133 68, 141 60, 144 51 C147 44, 141 42, 138 49 C136 56, 142 64, 150 61 C156 59, 160 51, 162 45 C163 54, 166 64, 171 64 C176 64, 182 52, 186 44 C185 52, 186 62, 191 63 C196 64, 202 56, 205 47 C207 41, 201 40, 198 46"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* "i" stem, "ll" ascenders, and trailing "a" */}
        <path
          d="M205 47 C204 56, 206 63, 212 63 C219 63, 229 36, 234 18 C230 34, 226 54, 231 62 C236 67, 246 36, 251 17 C247 35, 243 55, 249 62 C254 66, 263 56, 267 48 C271 42, 265 40, 260 47 C256 54, 258 63, 265 62 C270 61, 274 53, 276 46 C275 55, 278 63, 286 61 C298 58, 316 50, 336 45"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Crossbar for "t" */}
        <path
          d="M120 39 C129 37, 139 36, 147 35"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Delicate dot above "i" */}
        <circle cx="206" cy="33" r="1.7" fill="currentColor" />
      </svg>

      {showSubtext && (
        <span className="mt-1 text-[9px] sm:text-[10px] tracking-[0.38em] uppercase font-light opacity-85">
          East Coast Road · Chennai
        </span>
      )}
    </div>
  );
}
