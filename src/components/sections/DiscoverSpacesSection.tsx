"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pencil, Plus, Trash2, X } from "lucide-react";
import { useCms } from "@/context/CmsContext";
import { AdminImageButton, EditableText } from "@/components/admin/AdminControls";
import type { SpaceCategoryItem } from "@/types/cms";

function InteriorSketch() {
  return (
    <svg
      viewBox="0 0 80 72"
      fill="none"
      aria-hidden="true"
      className="h-14 w-16 text-[#352D25]/65"
    >
      <path d="M18 12 H30 L27 24 H21 L18 12 Z" stroke="currentColor" strokeWidth="1.1" />
      <path d="M24 24 V58 M18 58 H30" stroke="currentColor" strokeWidth="1.1" />
      <path
        d="M38 36 C38 30, 44 28, 52 28 C60 28, 66 30, 66 36 V44 H38 V36 Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <rect x="36" y="42" width="32" height="10" rx="2" stroke="currentColor" strokeWidth="1.1" />
      <path d="M40 52 V58 M64 52 V58" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

function ExteriorPalmSketch() {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className="h-16 w-16 text-[#352D25]/65"
    >
      <path
        d="M36 72 C35 54, 38 36, 42 22"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M42 22 C30 16, 18 20, 12 28 M42 22 C30 10, 20 8, 12 12 M42 22 C54 14, 66 16, 72 24 M42 22 C56 24, 64 34, 66 44 M42 22 C36 28, 28 36, 24 44"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path d="M22 72 H52" stroke="currentColor" strokeWidth="0.9" />
    </svg>
  );
}

function OverallVillaSketch() {
  return (
    <svg
      viewBox="0 0 96 64"
      fill="none"
      aria-hidden="true"
      className="h-14 w-20 text-[#352D25]/65"
    >
      <path
        d="M18 30 L48 14 L78 30 M24 30 V50 H72 V30"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <rect x="42" y="37" width="12" height="13" stroke="currentColor" strokeWidth="1" />
      <rect x="29" y="35" width="7" height="7" stroke="currentColor" strokeWidth="1" />
      <rect x="60" y="35" width="7" height="7" stroke="currentColor" strokeWidth="1" />
      <path d="M8 50 H88" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="15" cy="43" r="5" stroke="currentColor" strokeWidth="1" />
      <circle cx="81" cy="43" r="5" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

const ROTATIONS = [
  { card: "-rotate-[2.5deg]", tape: "left-5 -rotate-[14deg]" },
  { card: "rotate-0", tape: "left-1/2 -translate-x-1/2 rotate-[1deg]" },
  { card: "rotate-[2.5deg]", tape: "right-5 rotate-[14deg]" },
];

/**
 * Scrapbook "Discover the Spaces" Section
 * Supports on-page Admin editing, image uploads, and creating/editing/deleting categories.
 */
export function DiscoverSpacesSection() {
  const { content, isAdmin, updateContent } = useCms();
  const ds = content.discoverSpaces;
  const [editingCat, setEditingCat] = useState<SpaceCategoryItem | null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const scrollToSlide = (index: number) => {
    const container = sliderRef.current;
    if (!container) return;
    const clamped = Math.max(0, Math.min(index, ds.categories.length - 1));
    const child = container.children[clamped] as HTMLElement | undefined;
    if (child) {
      child.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
      setActiveSlide(clamped);
    }
  };

  const handleSliderScroll = () => {
    const container = sliderRef.current;
    if (!container || !container.children.length) return;
    const center = container.scrollLeft + container.clientWidth / 2;
    let closestIdx = 0;
    let minDiff = Infinity;
    Array.from(container.children).forEach((el, idx) => {
      const node = el as HTMLElement;
      const elCenter = node.offsetLeft + node.offsetWidth / 2;
      const diff = Math.abs(center - elCenter);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    setActiveSlide(closestIdx);
  };

  const setField = (field: "label" | "heading" | "subtitle", value: string) =>
    updateContent((prev) => ({
      ...prev,
      discoverSpaces: { ...prev.discoverSpaces, [field]: value },
    }));

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCat) return;
    const slug =
      editingCat.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-") ||
      `space-${Date.now()}`;
    const normalized: SpaceCategoryItem = { ...editingCat, slug };

    updateContent((prev) => {
      const exists = prev.discoverSpaces.categories.some(
        (c) => c.id === normalized.id
      );
      const nextCats = exists
        ? prev.discoverSpaces.categories.map((c) =>
            c.id === normalized.id ? normalized : c
          )
        : [...prev.discoverSpaces.categories, normalized];
      return {
        ...prev,
        discoverSpaces: { ...prev.discoverSpaces, categories: nextCats },
      };
    });
    setEditingCat(null);
  };

  const handleDeleteCategory = (id: string) => {
    if (ds.categories.length <= 1) return;
    updateContent((prev) => ({
      ...prev,
      discoverSpaces: {
        ...prev.discoverSpaces,
        categories: prev.discoverSpaces.categories.filter((c) => c.id !== id),
      },
    }));
  };

  return (
    <section
      id="discover-spaces"
      aria-label="Discover the Spaces"
      className="crumpled-paper relative w-full overflow-hidden py-20 text-[#352D25] sm:py-28 lg:py-32"
    >
      {/* Top-left vintage palm illustration */}
      <img
        src="/images/pattern (2).png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 -top-6 z-10 h-44 w-32 rotate-[12deg] object-contain opacity-45 mix-blend-multiply sm:h-56 sm:w-40"
      />

      {/* Bottom-right vintage palm illustration */}
      <img
        src="/images/pattern (2).png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -right-6 z-10 h-44 w-32 -rotate-[10deg] object-contain opacity-50 mix-blend-multiply sm:h-56 sm:w-40"
      />

      <div className="relative z-20 mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
        {/* ================= HEADER ================= */}
        <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
          <div className="flex w-full max-w-sm items-center gap-4">
            <span className="h-px flex-1 bg-[#42452C]/35" aria-hidden="true" />
            <span className="masking-tape px-5 py-1 font-serif-luxury text-[11px] font-medium uppercase tracking-[0.24em] text-[#352D25]">
              <EditableText
                value={ds.label}
                onChange={(v) => setField("label", v)}
              />
            </span>
            <span className="h-px flex-1 bg-[#42452C]/35" aria-hidden="true" />
          </div>

          <div className="relative mt-4">
            <h2 className="font-handwritten text-5xl leading-none text-[#42452C] sm:text-6xl lg:text-[4.5rem]">
              <EditableText
                value={ds.heading}
                onChange={(v) => setField("heading", v)}
              />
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

            <svg
              viewBox="0 0 280 18"
              fill="none"
              aria-hidden="true"
              className="mx-auto mt-1 h-3.5 w-56 text-[#42452C]/80 sm:w-72"
            >
              <path
                d="M6 12 C95 4, 185 4, 274 11"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="mt-5 max-w-xl font-serif-luxury text-base leading-relaxed text-[#352D25] sm:text-lg">
            <EditableText
              value={ds.subtitle}
              multiline
              onChange={(v) => setField("subtitle", v)}
            />
          </p>

          {isAdmin && (
            <button
              type="button"
              onClick={() =>
                setEditingCat({
                  id: `cat-${Date.now()}`,
                  slug: `space-${ds.categories.length + 1}`,
                  title: "New Space",
                  description: "Curated space at Nestovilla ECR.",
                  coverImage: ds.categories[0]?.coverImage || "",
                })
              }
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#858A53] px-4 py-2 font-serif-luxury text-xs text-[#FAF5EB] shadow-md transition-colors hover:bg-[#42452C]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Category Box</span>
            </button>
          )}
        </div>

        {/* ================= TORN-PAPER CATEGORY CARDS ================= */}
        {/* Mobile: horizontal right-to-left snap slider | Desktop: 3-column grid */}
        <div
          ref={sliderRef}
          onScroll={handleSliderScroll}
          className="-mx-6 mt-10 flex snap-x snap-mandatory flex-nowrap gap-6 overflow-x-auto scroll-smooth px-8 pb-8 pt-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] md:mx-0 md:mt-14 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0 md:pt-0 lg:gap-10"
        >
          {ds.categories.map((card, idx) => {
            const rot = ROTATIONS[idx % ROTATIONS.length]!;
            const sketch =
              idx % 3 === 0 ? (
                <InteriorSketch />
              ) : idx % 3 === 1 ? (
                <ExteriorPalmSketch />
              ) : (
                <OverallVillaSketch />
              );

            return (
              <article
                key={card.id}
                className={`stationery-card group relative w-[78vw] max-w-[310px] shrink-0 snap-center px-2.5 pb-7 pt-2.5 shadow-[0_18px_40px_rgba(53,45,37,0.16)] transition-transform duration-500 hover:-translate-y-1.5 md:mx-auto md:w-full md:max-w-[340px] ${rot.card}`}
                style={{
                  clipPath:
                    "polygon(0% 1%, 15% 0%, 36% 1.2%, 58% 0%, 80% 1.2%, 100% 0.4%, 99% 28%, 100% 62%, 98.8% 99%, 76% 98.2%, 50% 100%, 24% 98.4%, 0% 99.6%, 1% 66%, 0% 34%)",
                }}
              >
                {/* Masking tape strip */}
                <div
                  aria-hidden="true"
                  className={`masking-tape pointer-events-none absolute -top-3 z-30 h-7 w-24 ${rot.tape}`}
                  style={{
                    clipPath:
                      "polygon(2% 8%, 98% 2%, 100% 34%, 97% 66%, 99% 96%, 4% 94%, 0% 62%, 3% 30%)",
                  }}
                />

                {/* Admin action buttons on card */}
                {isAdmin && (
                  <div className="absolute right-4 top-4 z-40 flex items-center gap-1.5">
                    <AdminImageButton
                      label="Photo"
                      onUploaded={(url) =>
                        updateContent((prev) => ({
                          ...prev,
                          discoverSpaces: {
                            ...prev.discoverSpaces,
                            categories: prev.discoverSpaces.categories.map((c) =>
                              c.id === card.id ? { ...c, coverImage: url } : c
                            ),
                          },
                        }))
                      }
                    />
                    <button
                      type="button"
                      aria-label={`Edit ${card.title}`}
                      onClick={() => setEditingCat({ ...card })}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF5EB] text-[#352D25] shadow-md hover:bg-[#42452C] hover:text-[#FAF5EB]"
                    >
                      <Pencil className="h-3 w-3" />
                    </button>
                    {ds.categories.length > 1 && (
                      <button
                        type="button"
                        aria-label={`Delete ${card.title}`}
                        onClick={() => handleDeleteCategory(card.id)}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-red-600/90 text-white shadow-md hover:bg-red-700"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                )}

                {/* Photo with torn paper bottom overlap */}
                <div className="relative h-56 w-full overflow-hidden bg-[#E6D6BC] sm:h-60">
                  <img
                    src={card.coverImage}
                    alt={`${card.title} at Nestovilla`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <svg
                    viewBox="0 0 320 26"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-px inset-x-0 h-5 w-full text-[#FAF5EB]"
                  >
                    <path
                      d="M0 14 L18 6 L36 16 L58 8 L78 15 L102 5 L126 16 L152 7 L176 15 L202 6 L228 15 L254 8 L280 16 L302 7 L320 14 V26 H0 Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>

                {/* Card footer */}
                <div className="relative flex items-end justify-between px-3 pt-2">
                  <div className="shrink-0 opacity-85">{sketch}</div>

                  <div className="flex flex-1 flex-col items-center text-center">
                    <h3 className="font-handwritten text-4xl leading-none text-[#42452C]">
                      <EditableText
                        value={card.title}
                        onChange={(v) =>
                          updateContent((prev) => ({
                            ...prev,
                            discoverSpaces: {
                              ...prev.discoverSpaces,
                              categories: prev.discoverSpaces.categories.map(
                                (c) =>
                                  c.id === card.id ? { ...c, title: v } : c
                              ),
                            },
                          }))
                        }
                      />
                    </h3>
                    <svg
                      viewBox="0 0 90 10"
                      fill="none"
                      aria-hidden="true"
                      className="mt-0.5 h-2 w-16 text-[#858A53]/70"
                    >
                      <path
                        d="M4 6 Q45 2 86 6"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    </svg>

                    <Link
                      href={`/gallery?category=${card.slug}`}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-[#42452C] px-5 py-2 font-serif-luxury text-xs tracking-[0.06em] text-[#FAF5EB] shadow-[0_6px_14px_rgba(66,69,44,0.22)] transition-all duration-300 hover:bg-[#A46B43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42452C]"
                    >
                      <span>Explore More</span>
                      <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Mobile slider controls (dots + arrows) */}
        {ds.categories.length > 1 && (
          <div className="mt-2 flex items-center justify-center gap-4 md:hidden">
            <button
              type="button"
              aria-label="Previous space"
              onClick={() => scrollToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#42452C]/25 bg-[#FAF5EB] text-[#42452C] transition-opacity disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              {ds.categories.map((cat, idx) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-label={`View ${cat.title}`}
                  onClick={() => scrollToSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeSlide === idx
                      ? "w-6 bg-[#42452C]"
                      : "w-2 bg-[#42452C]/30"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              aria-label="Next space"
              onClick={() => scrollToSlide(activeSlide + 1)}
              disabled={activeSlide === ds.categories.length - 1}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#42452C]/25 bg-[#FAF5EB] text-[#42452C] transition-opacity disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Category Add / Edit Modal */}
      {editingCat && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#352D25]/65 px-6 backdrop-blur-xs"
        >
          <form
            onSubmit={handleSaveCategory}
            className="stationery-card relative w-full max-w-md border border-[#E6D6BC] p-6 text-[#352D25] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setEditingCat(null)}
              className="absolute right-4 top-4 text-[#858A53] hover:text-[#42452C]"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="font-handwritten text-3xl text-[#42452C]">
              Category Box
            </h3>

            <div className="mt-4 space-y-3">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#858A53]">
                  Category Name
                </label>
                <input
                  type="text"
                  required
                  value={editingCat.title}
                  onChange={(e) =>
                    setEditingCat({
                      ...editingCat,
                      title: e.target.value,
                      slug: e.target.value
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-|-$/g, ""),
                    })
                  }
                  className="mt-1 w-full rounded-sm border border-[#E6D6BC] bg-[#F2E8D8]/50 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#858A53]">
                  Description
                </label>
                <textarea
                  rows={2}
                  required
                  value={editingCat.description}
                  onChange={(e) =>
                    setEditingCat({ ...editingCat, description: e.target.value })
                  }
                  className="mt-1 w-full rounded-sm border border-[#E6D6BC] bg-[#F2E8D8]/50 px-3 py-2 text-sm"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <AdminImageButton
                  label="Upload Cover Image"
                  onUploaded={(url) =>
                    setEditingCat({ ...editingCat, coverImage: url })
                  }
                />
                <button
                  type="submit"
                  className="rounded-md bg-[#42452C] px-5 py-2 font-serif-luxury text-xs text-[#FAF5EB] hover:bg-[#A46B43]"
                >
                  Save Category
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
