"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, X } from "lucide-react";
import {
  GALLERY_PHOTOS,
  SPACE_CATEGORY_META,
  type GalleryPhoto,
  type SpaceCategory,
} from "@/config/gallery";
import { SignatureLogo } from "@/components/hero/SignatureLogo";

type FilterTab = "all" | SpaceCategory;

function GalleryContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawCategory = searchParams.get("category");

  const activeTab: FilterTab =
    rawCategory === "interior" ||
    rawCategory === "exterior" ||
    rawCategory === "overall"
      ? rawCategory
      : "all";

  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  const visibleCategories: SpaceCategory[] = useMemo(() => {
    if (activeTab === "all") return ["interior", "exterior", "overall"];
    return [activeTab];
  }, [activeTab]);

  const handleSelectTab = (tab: FilterTab) => {
    if (tab === "all") {
      router.replace("/gallery", { scroll: false });
    } else {
      router.replace(`/gallery?category=${tab}`, { scroll: false });
    }
  };

  return (
    <main className="crumpled-paper min-h-[100dvh] w-full pb-24 text-[#352D25]">
      {/* Top Bar */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-7 sm:px-10 lg:px-12">
        <Link
          href="/#discover-spaces"
          className="inline-flex items-center gap-2 rounded-full border border-[#42452C]/30 bg-[#FAF5EB]/70 px-4 py-1.5 font-serif-luxury text-xs tracking-[0.12em] text-[#42452C] transition-colors hover:bg-[#42452C] hover:text-[#FAF5EB]"
        >
          <ArrowLeft className="h-3.5 w-3.5 stroke-[1.4]" aria-hidden="true" />
          <span>Back to Villa</span>
        </Link>

        <Link href="/" aria-label="Nestovilla Home" className="text-[#42452C]">
          <SignatureLogo size="sm" />
        </Link>
      </header>

      {/* Gallery Header & Category Tabs */}
      <section className="mx-auto max-w-6xl px-6 pt-4 sm:px-10 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <div className="flex w-full max-w-xs items-center gap-4">
            <span className="h-px flex-1 bg-[#42452C]/35" aria-hidden="true" />
            <span className="masking-tape px-4 py-1 font-serif-luxury text-[11px] font-medium uppercase tracking-[0.24em] text-[#352D25]">
              VILLA GALLERY
            </span>
            <span className="h-px flex-1 bg-[#42452C]/35" aria-hidden="true" />
          </div>

          <h1 className="mt-4 font-handwritten text-5xl text-[#42452C] sm:text-6xl lg:text-7xl">
            Curated Spaces of Nestovilla
          </h1>
          <p className="mt-3 max-w-xl font-serif-luxury text-base text-[#352D25]/85 sm:text-lg">
            Browse our private coastal sanctuary by space — from tranquil
            interiors to the infinity pool terrace and full estate views.
          </p>

          {/* Category Filter Tabs */}
          <nav
            aria-label="Gallery categories"
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            {(
              [
                { key: "all", label: "All Spaces" },
                { key: "interior", label: "Interior" },
                { key: "exterior", label: "Exterior" },
                { key: "overall", label: "Overall" },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleSelectTab(tab.key)}
                  className={`rounded-full px-6 py-2 font-serif-luxury text-xs uppercase tracking-[0.18em] transition-all duration-300 ${
                    isActive
                      ? "bg-[#42452C] text-[#FAF5EB] shadow-[0_8px_18px_rgba(66,69,44,0.22)]"
                      : "border border-[#42452C]/30 bg-[#FAF5EB]/70 text-[#42452C] hover:border-[#42452C]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Categorized Sections */}
        <div className="mt-14 space-y-20">
          {visibleCategories.map((category) => {
            const meta = SPACE_CATEGORY_META[category];
            const photos = GALLERY_PHOTOS[category];

            return (
              <section key={category} aria-label={`${meta.label} Gallery`}>
                <div className="mb-8 flex flex-col justify-between gap-2 border-b border-[#E6D6BC] pb-4 sm:flex-row sm:items-end">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#A46B43]">
                      Collection · {photos.length} Photographs
                    </span>
                    <h2 className="mt-1 font-handwritten text-4xl text-[#42452C] sm:text-5xl">
                      {meta.label}
                    </h2>
                  </div>
                  <p className="max-w-md font-serif-luxury text-sm text-[#352D25]/80">
                    {meta.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-2">
                  {photos.map((photo, idx) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setLightboxPhoto(photo)}
                      className={`stationery-card group relative flex flex-col p-3 text-left shadow-[0_16px_36px_rgba(53,45,37,0.14)] transition-transform duration-500 hover:-translate-y-1 ${
                        idx % 2 === 0 ? "-rotate-[0.6deg]" : "rotate-[0.6deg]"
                      }`}
                    >
                      {/* Masking tape at top */}
                      <div
                        aria-hidden="true"
                        className="masking-tape pointer-events-none absolute -top-3 left-1/2 z-20 h-6 w-24 -translate-x-1/2"
                      />
                      <div className="relative h-64 w-full overflow-hidden bg-[#E6D6BC] sm:h-72">
                        <img
                          src={photo.src}
                          alt={photo.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex items-baseline justify-between px-2 pt-3 pb-1">
                        <div>
                          <h3 className="font-handwritten text-2xl text-[#42452C]">
                            {photo.title}
                          </h3>
                          <p className="mt-0.5 font-serif-luxury text-xs text-[#352D25]/75">
                            {photo.caption}
                          </p>
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#858A53]">
                          0{idx + 1}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </section>

      {/* Lightbox Preview Modal */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#352D25]/80 px-6 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="stationery-card relative w-full max-w-4xl p-3 sm:p-5 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close photo preview"
              className="absolute right-6 top-6 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF5EB]/90 text-[#42452C] transition-colors hover:bg-[#42452C] hover:text-[#FAF5EB]"
            >
              <X className="h-4 w-4 stroke-[1.4]" />
            </button>

            <div className="max-h-[70dvh] w-full overflow-hidden bg-[#E6D6BC]">
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.title}
                className="h-full max-h-[70dvh] w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between gap-2 px-2 pt-4 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A46B43]">
                  {SPACE_CATEGORY_META[lightboxPhoto.category].label}
                </span>
                <h3 className="font-handwritten text-3xl text-[#42452C]">
                  {lightboxPhoto.title}
                </h3>
              </div>
              <p className="font-serif-luxury text-sm text-[#352D25]/80">
                {lightboxPhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default function GalleryPage() {
  return (
    <Suspense
      fallback={
        <div className="crumpled-paper flex min-h-[100dvh] items-center justify-center font-handwritten text-3xl text-[#42452C]">
          Loading Villa Gallery...
        </div>
      }
    >
      <GalleryContent />
    </Suspense>
  );
}
