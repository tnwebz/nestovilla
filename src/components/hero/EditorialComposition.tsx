"use client";

import React from "react";
import { VILLA_VIDEOS } from "@/config/media";
import { CinematicVideo } from "./CinematicVideo";

interface EditorialCompositionProps {
  isVisible?: boolean;
}

/**
 * Asymmetric editorial typography & cinematic video strips for Scene C (2.5s - 5.0s)
 * and Scene D exit (5.0s - 6.5s).
 *
 * Uses overflow-hidden vertical text masks and horizontal clip-path reveals
 * controlled by the coordinated GSAP master timeline via `data-gsap` attributes.
 */
export function EditorialComposition({
  isVisible = true,
}: EditorialCompositionProps) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      aria-hidden={!isVisible}
    >
      {/* ===================== DESKTOP & TABLET COMPOSITION ===================== */}
      <div className="relative hidden h-full w-full md:block">
        {/* Upper-right narrow horizontal video strip */}
        <div
          data-gsap="strip-top-right"
          className="will-change-clip absolute right-[3.5%] top-[9.5vh] h-[19vh] w-[44vw] overflow-hidden bg-[#E5E1DC]"
        >
          <CinematicVideo asset={VILLA_VIDEOS.coastline} isActive={isVisible} />
        </div>

        {/* Upper-left oversized pale warm-grey "ESCAPE" + overlapping "BEYOND THE EVERYDAY" */}
        <div className="absolute left-[4.5%] top-[16vh] z-20 lg:left-[5.5%] lg:top-[15vh]">
          <div className="overflow-hidden">
            <h2
              data-gsap="word-escape"
              className="font-editorial select-none font-extralight uppercase leading-[0.84] tracking-[-0.025em] text-[#B39E80]"
              style={{ fontSize: "clamp(4.75rem, 13.2vw, 12.25rem)" }}
            >
              ESCAPE
            </h2>
          </div>

          <div className="-mt-[1.4vw] ml-[6.5vw] overflow-hidden">
            <p
              data-gsap="word-beyond"
              className="font-editorial select-none font-light uppercase leading-[1.05] tracking-[0.14em] text-[#352D25]"
              style={{ fontSize: "clamp(1.05rem, 2.35vw, 2.25rem)" }}
            >
              BEYOND THE EVERYDAY
            </p>
          </div>
        </div>

        {/* Middle-left wide horizontal video strip (~75% viewport width) */}
        <div
          data-gsap="strip-mid-left"
          className="will-change-clip absolute left-0 top-[39vh] h-[18.5vh] w-[75vw] overflow-hidden bg-[#E5E1DC]"
        >
          <CinematicVideo
            asset={VILLA_VIDEOS.architecture}
            isActive={isVisible}
          />
        </div>

        {/* Lower-right "DISCOVER" + wide "COASTAL PERFECTION." */}
        <div className="absolute bottom-[9vh] right-[4%] z-20 flex flex-col items-end text-right lg:bottom-[10vh] lg:right-[4.5%]">
          <div className="mr-[3vw] overflow-hidden">
            <span
              data-gsap="word-discover"
              className="font-editorial block select-none font-extralight uppercase leading-[0.88] tracking-[0.02em] text-[#B39E80]"
              style={{ fontSize: "clamp(3.2rem, 8.2vw, 8.25rem)" }}
            >
              DISCOVER
            </span>
          </div>

          <div className="-mt-[0.8vw] overflow-hidden">
            <p
              data-gsap="word-perfection"
              className="font-editorial select-none font-extralight uppercase leading-[0.98] tracking-[0.05em] text-[#352D25]"
              style={{ fontSize: "clamp(2.1rem, 5.1vw, 5.15rem)" }}
            >
              COASTAL PERFECTION.
            </p>
          </div>
        </div>
      </div>

      {/* ===================== DEDICATED MOBILE COMPOSITION ===================== */}
      <div className="relative h-full w-full md:hidden">
        {/* Top-right narrow coastal video strip */}
        <div
          data-gsap="mobile-strip-top"
          className="will-change-clip absolute right-3 top-[12dvh] h-[18dvh] w-[58vw] overflow-hidden bg-[#E6D6BC]"
        >
          <CinematicVideo asset={VILLA_VIDEOS.coastline} isActive={isVisible} />
        </div>

        {/* Upper-left ESCAPE + BEYOND THE EVERYDAY interlocking with strips */}
        <div className="absolute left-4 top-[28dvh] z-20">
          <div className="overflow-hidden">
            <h2
              data-gsap="mobile-word-escape"
              className="font-editorial select-none font-extralight uppercase leading-[0.84] tracking-[-0.02em] text-[#B39E80]"
              style={{ fontSize: "clamp(3.75rem, 19vw, 5.5rem)" }}
            >
              ESCAPE
            </h2>
          </div>
          <div className="-mt-2.5 ml-2 overflow-hidden">
            <p
              data-gsap="mobile-word-beyond"
              className="font-editorial select-none font-light uppercase tracking-[0.14em] text-[#352D25]"
              style={{ fontSize: "clamp(0.85rem, 3.8vw, 1.1rem)" }}
            >
              BEYOND THE EVERYDAY
            </p>
          </div>
        </div>

        {/* Middle-left wide horizontal architectural strip touching BEYOND THE EVERYDAY */}
        <div
          data-gsap="mobile-strip-mid"
          className="will-change-clip absolute left-0 top-[44dvh] h-[26dvh] w-[88vw] overflow-hidden bg-[#E6D6BC]"
        >
          <CinematicVideo
            asset={VILLA_VIDEOS.architecture}
            isActive={isVisible}
          />
        </div>

        {/* Lower-right DISCOVER + COASTAL PERFECTION. snug against the second strip */}
        <div className="absolute right-4 top-[71.5dvh] z-20 text-right">
          <div className="overflow-hidden">
            <span
              data-gsap="mobile-word-discover"
              className="font-editorial block select-none font-extralight uppercase leading-[0.86] tracking-[0.02em] text-[#B39E80]"
              style={{ fontSize: "clamp(3rem, 14.5vw, 4.25rem)" }}
            >
              DISCOVER
            </span>
          </div>
          <div className="-mt-1.5 overflow-hidden">
            <p
              data-gsap="mobile-word-perfection"
              className="font-editorial select-none font-extralight uppercase leading-[1.04] tracking-[0.05em] text-[#352D25]"
              style={{ fontSize: "clamp(1.35rem, 6.1vw, 1.9rem)" }}
            >
              COASTAL PERFECTION.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
