"use client";

import React from "react";
import { Pause, Play } from "lucide-react";

interface VideoPlayControlProps {
  isPlaying?: boolean;
  onClick?: () => void;
  className?: string;
  label?: string;
}

/**
 * Small circular video play control positioned above the central logo,
 * matching the understated geometric proportion of the reference.
 */
export function VideoPlayControl({
  isPlaying = true,
  onClick,
  className = "",
  label = "Open villa film",
}: VideoPlayControlProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`group relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/75 text-white transition-all duration-500 ease-out hover:scale-105 hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white ${className}`}
    >
      {isPlaying ? (
        <Play
          className="h-3 w-3 translate-x-[1px] fill-current stroke-[1.5] transition-transform duration-300 group-hover:scale-110"
          aria-hidden="true"
        />
      ) : (
        <Pause
          className="h-3 w-3 stroke-[1.5] transition-transform duration-300 group-hover:scale-110"
          aria-hidden="true"
        />
      )}
    </button>
  );
}
