"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  HeroCarousel,
  type HeroCarouselItem,
} from "@/components/ui/hero-carousel";

const RESORT_IMG = (num: number) =>
  `/images/drive-download-20261204T090424Z-1-001/resort-img (${num}).JPG`;

const VILLA_VIEWS: HeroCarouselItem[] = [
  {
    id: "stone-waterfall",
    title: "Cascading\nWaterfall",
    image: RESORT_IMG(1),
    credit: "VIEWS OF NESTOVILLA · 01",
    meta: ["NATURAL STONE", "KOI GARDEN", "ECR CHENNAI"],
    accent: "#42452C", // Deep olive green
  },
  {
    id: "shaded-veranda",
    title: "Coastal\nVeranda",
    image: RESORT_IMG(23),
    credit: "VIEWS OF NESTOVILLA · 02",
    meta: ["CARVED COLUMNS", "SEA BREEZE", "PRIVATE GROUNDS"],
    accent: "#858A53", // Botanical green
  },
  {
    id: "sanctuary-suite",
    title: "Sanctuary\nSuite",
    image: RESORT_IMG(61),
    credit: "VIEWS OF NESTOVILLA · 03",
    meta: ["TEAK & LINEN", "QUIET LUXURY", "MORNING LIGHT"],
    accent: "#A46B43", // Earthy terracotta
  },
  {
    id: "dining-pavilion",
    title: "Timber\nDining",
    image: RESORT_IMG(52),
    credit: "VIEWS OF NESTOVILLA · 04",
    meta: ["LIVE-EDGE STONE", "WARM PENDANTS", "ECR COAST"],
    accent: "#352D25", // Dark walnut
  },
  {
    id: "garden-buddha",
    title: "Evening\nSanctuary",
    image: RESORT_IMG(50),
    credit: "VIEWS OF NESTOVILLA · 05",
    meta: ["AMBER GLOW", "SERENE GARDEN", "EAST COAST ROAD"],
    accent: "#8C5835", // Warm terracotta
  },
  {
    id: "villa-elevation",
    title: "Nestovilla\nGrounds",
    image: RESORT_IMG(35),
    credit: "VIEWS OF NESTOVILLA · 06",
    meta: ["PRIVATE ESTATE", "MANICURED LAWN", "CHENNAI"],
    accent: "#5A5F3D", // Muted olive
  },
];

/**
 * Full-bleed editorial filmstrip showcasing the architectural & coastal views
 * of Nestovilla (ECR, Chennai), graded in the Warm Organic Luxury palette.
 * Stays on the 1st slide until the user scrolls into this section.
 */
export function VillaViewsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setInView(entry.isIntersecting);
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="villa-views"
      ref={sectionRef}
      aria-label="Views of Nestovilla"
      className="relative h-[100dvh] w-full overflow-hidden"
    >
      <HeroCarousel
        items={VILLA_VIEWS}
        defaultIndex={0}
        autoplay={inView}
        autoplayDelay={5000}
      />
    </section>
  );
}
