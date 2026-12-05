"use client";

import React from "react";
import { ChevronDown, Mail } from "lucide-react";

interface ScrollIndicatorProps {
  onEnquireClick?: () => void;
  onScrollClick?: () => void;
  isTimelinePaused?: boolean;
  onToggleTimeline?: () => void;
}

/**
 * Bottom-left corner chrome micro-interactions matching the reference:
 * - Minimal mail icon + downward scroll chevron
 * Color transitions smoothly via CSS custom properties (--nav-ink).
 */
export function ScrollIndicator({
  onEnquireClick,
  onScrollClick,
}: ScrollIndicatorProps) {
  return (
    <div className="pointer-events-auto fixed bottom-6 left-6 z-30 flex flex-col items-center gap-4 sm:bottom-8 sm:left-10">
      <button
        type="button"
        onClick={onEnquireClick}
        aria-label="Private villa enquiries"
        style={{ color: "var(--nav-ink)" }}
        className="p-1 opacity-80 transition-all duration-300 hover:opacity-100 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current"
      >
        <Mail className="h-[15px] w-[15px] stroke-[1.25]" />
      </button>

      <button
        type="button"
        onClick={onScrollClick}
        aria-label="Scroll down to explore"
        style={{ color: "var(--nav-ink)" }}
        className="group p-1 opacity-80 transition-all duration-300 hover:opacity-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current"
      >
        <ChevronDown className="h-4 w-4 stroke-[1.25] transition-transform duration-500 group-hover:translate-y-1" />
      </button>
    </div>
  );
}
