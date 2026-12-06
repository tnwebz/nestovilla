"use client";

import React, { useState } from "react";
import { ArrowRight, Pencil, Plus, Star, Trash2, X } from "lucide-react";
import { Marquee } from "@/components/ui/marquee";
import { useCms } from "@/context/CmsContext";
import { AdminImageButton, EditableText } from "@/components/admin/AdminControls";
import type { CmsReviewItem } from "@/types/cms";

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

function LaurelStat({
  value,
  label,
  onValueChange,
  onLabelChange,
}: {
  value: string;
  label: string;
  onValueChange: (v: string) => void;
  onLabelChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-1.5">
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
          <EditableText value={value} onChange={onValueChange} />
        </p>
        <p className="font-serif-luxury text-[11px] text-[#352D25]/80">
          <EditableText value={label} onChange={onLabelChange} />
        </p>
      </div>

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

function ScrapbookReviewCard({
  review,
  isAdmin,
  onEdit,
  onDelete,
}: {
  review: CmsReviewItem;
  isAdmin: boolean;
  onEdit?: (r: CmsReviewItem) => void;
  onDelete?: (id: string) => void;
}) {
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
      <div
        aria-hidden="true"
        className={`masking-tape pointer-events-none absolute -top-3 z-20 h-6 w-20 ${
          isFeatured ? "left-12 -rotate-[4deg]" : "right-8 rotate-[2deg]"
        }`}
      />

      {isAdmin && (
        <div className="absolute right-3 top-3 z-30 flex items-center gap-1">
          {onEdit && (
            <button
              type="button"
              onClick={() => onEdit(review)}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF5EB] text-[#352D25] shadow-md hover:bg-[#42452C] hover:text-[#FAF5EB]"
            >
              <Pencil className="h-3 w-3" />
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={() => onDelete(review.id)}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-red-600/90 text-white shadow-md hover:bg-red-700"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          )}
        </div>
      )}

      {review.hasHeart && !isAdmin && (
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

          <div className="mt-3 flex items-center gap-0.5 text-[#E5A93B]">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ))}
          </div>

          <p className="mt-3 font-serif-luxury text-sm leading-relaxed text-[#352D25]">
            <span className="mr-1 font-serif text-lg text-[#858A53]">&ldquo;</span>
            {review.body}
            <span className="ml-1 font-serif text-lg text-[#858A53]">&rdquo;</span>
          </p>
        </div>
      </div>
    </article>
  );
}

/**
 * Handcrafted Scrapbook "Guest Reviews" Section
 * Editable in On-Page Admin Mode.
 */
export function ReviewsSection() {
  const { content, isAdmin, updateContent } = useCms();
  const rev = content.reviews;
  const [editingReview, setEditingReview] = useState<CmsReviewItem | null>(
    null
  );

  const setField = (
    field: Exclude<keyof typeof rev, "items">,
    value: string
  ) =>
    updateContent((prev) => ({
      ...prev,
      reviews: { ...prev.reviews, [field]: value },
    }));

  const handleSaveReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingReview) return;
    updateContent((prev) => {
      const exists = prev.reviews.items.some((r) => r.id === editingReview.id);
      const nextItems = exists
        ? prev.reviews.items.map((r) =>
            r.id === editingReview.id ? editingReview : r
          )
        : [...prev.reviews.items, editingReview];
      return { ...prev, reviews: { ...prev.reviews, items: nextItems } };
    });
    setEditingReview(null);
  };

  const handleDeleteReview = (id: string) => {
    if (rev.items.length <= 1) return;
    updateContent((prev) => ({
      ...prev,
      reviews: {
        ...prev.reviews,
        items: prev.reviews.items.filter((r) => r.id !== id),
      },
    }));
  };

  return (
    <section
      id="reviews"
      aria-label="Guest Reviews"
      className="crumpled-paper relative w-full overflow-hidden py-20 text-[#352D25] sm:py-28 lg:py-32"
    >
      <img
        src="/images/pattern (2).png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 -top-6 z-10 h-44 w-32 rotate-[10deg] object-contain opacity-45 mix-blend-multiply sm:h-56 sm:w-40"
      />

      <img
        src="/images/pattern (1).png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -left-6 z-20 h-36 w-36 object-contain mix-blend-multiply sm:h-48 sm:w-48"
      />

      <img
        src="/images/pattern (2).png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -right-6 z-10 h-44 w-32 -rotate-[10deg] object-contain opacity-50 mix-blend-multiply sm:h-56 sm:w-40"
      />

      <div className="relative z-20 mx-auto max-w-5xl px-6 sm:px-10">
        <div className="flex flex-col items-center text-center">
          <div className="flex w-full max-w-sm items-center gap-4">
            <span className="h-px flex-1 bg-[#42452C]/35" aria-hidden="true" />
            <span className="masking-tape px-5 py-1 font-serif-luxury text-[11px] font-medium uppercase tracking-[0.24em] text-[#352D25]">
              <EditableText
                value={rev.label}
                onChange={(v) => setField("label", v)}
              />
            </span>
            <span className="h-px flex-1 bg-[#42452C]/35" aria-hidden="true" />
          </div>

          <div className="relative mt-4">
            <h2 className="font-handwritten text-5xl leading-none text-[#42452C] sm:text-6xl lg:text-[4.5rem]">
              <EditableText
                value={rev.heading}
                onChange={(v) => setField("heading", v)}
              />
            </h2>
          </div>

          <p className="mt-3 font-serif-luxury text-base text-[#352D25] sm:text-lg">
            <EditableText
              value={rev.subtitle}
              onChange={(v) => setField("subtitle", v)}
            />
          </p>

          {isAdmin && (
            <button
              type="button"
              onClick={() =>
                setEditingReview({
                  id: `rev-${Date.now()}`,
                  name: "Guest Name",
                  initials: "GN",
                  source: "on Google",
                  body: "Memorable coastal stay at Nestovilla!",
                })
              }
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#858A53] px-4 py-1.5 font-serif-luxury text-xs text-[#FAF5EB] shadow-md hover:bg-[#42452C]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Guest Review</span>
            </button>
          )}
        </div>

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
                <EditableText
                  value={rev.googleRating}
                  onChange={(v) => setField("googleRating", v)}
                />
              </span>
              <div>
                <div className="flex items-center gap-0.5 text-[#E5A93B]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-[11px] text-[#352D25]/75">
                  <EditableText
                    value={rev.googleCount}
                    onChange={(v) => setField("googleCount", v)}
                  />
                </p>
              </div>
            </div>
          </div>

          <div className="hidden h-8 w-px bg-[#42452C]/20 lg:block" />

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            <LaurelStat
              value={rev.stat1Value}
              label={rev.stat1Label}
              onValueChange={(v) => setField("stat1Value", v)}
              onLabelChange={(v) => setField("stat1Label", v)}
            />
            <LaurelStat
              value={rev.stat2Value}
              label={rev.stat2Label}
              onValueChange={(v) => setField("stat2Value", v)}
              onLabelChange={(v) => setField("stat2Label", v)}
            />
            <LaurelStat
              value={rev.stat3Value}
              label={rev.stat3Label}
              onValueChange={(v) => setField("stat3Value", v)}
              onLabelChange={(v) => setField("stat3Label", v)}
            />
          </div>
        </div>
      </div>

      <div className="relative z-20 mt-12 w-full">
        <Marquee pauseOnHover={!isAdmin} className="[--duration:38s] [--gap:1.75rem]">
          {rev.items.map((review) => (
            <ScrapbookReviewCard
              key={review.id}
              review={review}
              isAdmin={isAdmin}
              onEdit={(r) => setEditingReview({ ...r })}
              onDelete={handleDeleteReview}
            />
          ))}
        </Marquee>

        <div className="pointer-events-none absolute inset-y-0 left-0 z-30 w-16 bg-gradient-to-r from-[#F2E8D8] to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-30 w-16 bg-gradient-to-l from-[#F2E8D8] to-transparent sm:w-28" />
      </div>

      <div className="relative z-20 mt-10 flex justify-center">
        <a
          href={rev.ctaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 rounded-lg bg-[#42452C] px-7 py-3 font-serif-luxury text-sm tracking-[0.06em] text-[#FAF5EB] shadow-[0_10px_24px_rgba(66,69,44,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A46B43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42452C]"
        >
          <span>
            <EditableText
              value={rev.ctaText}
              onChange={(v) => setField("ctaText", v)}
            />
          </span>
          <ArrowRight className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
        </a>
      </div>

      {editingReview && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#352D25]/65 px-6 backdrop-blur-xs"
        >
          <form
            onSubmit={handleSaveReview}
            className="stationery-card relative w-full max-w-md border border-[#E6D6BC] p-6 text-[#352D25] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setEditingReview(null)}
              className="absolute right-4 top-4 text-[#858A53] hover:text-[#42452C]"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="font-handwritten text-3xl text-[#42452C]">
              Guest Review
            </h3>

            <div className="mt-4 space-y-3">
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#858A53]">
                    Guest Name
                  </label>
                  <input
                    type="text"
                    required
                    value={editingReview.name}
                    onChange={(e) =>
                      setEditingReview({
                        ...editingReview,
                        name: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-sm border border-[#E6D6BC] bg-[#F2E8D8]/50 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#858A53]">
                    Initials
                  </label>
                  <input
                    type="text"
                    maxLength={2}
                    required
                    value={editingReview.initials}
                    onChange={(e) =>
                      setEditingReview({
                        ...editingReview,
                        initials: e.target.value.toUpperCase(),
                      })
                    }
                    className="mt-1 w-full rounded-sm border border-[#E6D6BC] bg-[#F2E8D8]/50 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#858A53]">
                  Review Quote
                </label>
                <textarea
                  rows={3}
                  required
                  value={editingReview.body}
                  onChange={(e) =>
                    setEditingReview({ ...editingReview, body: e.target.value })
                  }
                  className="mt-1 w-full rounded-sm border border-[#E6D6BC] bg-[#F2E8D8]/50 px-3 py-2 text-sm"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <AdminImageButton
                  label="Optional Photo"
                  onUploaded={(url) =>
                    setEditingReview({
                      ...editingReview,
                      featuredPhoto: url,
                      hasHeart: true,
                    })
                  }
                />
                <button
                  type="submit"
                  className="rounded-md bg-[#42452C] px-5 py-2 font-serif-luxury text-xs text-[#FAF5EB] hover:bg-[#A46B43]"
                >
                  Save Review
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
