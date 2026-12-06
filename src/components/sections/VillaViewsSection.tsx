"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { HeroCarousel } from "@/components/ui/hero-carousel";
import { AdminImageButton } from "@/components/admin/AdminControls";
import { useCms } from "@/context/CmsContext";
import type { VillaViewItem } from "@/types/cms";

/**
 * Full-bleed editorial filmstrip showcasing the architectural & coastal views
 * of Nestovilla (ECR, Chennai).
 * In Admin Mode, allows editing slide title/credit/meta/image, adding new slides, or deleting.
 */
export function VillaViewsSection() {
  const { content, isAdmin, updateContent } = useCms();
  const sectionRef = useRef<HTMLElement | null>(null);
  const isAdminRef = useRef(isAdmin);
  isAdminRef.current = isAdmin;
  const wasInViewRef = useRef(false);
  const [inView, setInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [editingSlide, setEditingSlide] = useState<VillaViewItem | null>(null);

  const views = content.villaViews;
  const currentView = views[Math.min(activeIndex, Math.max(0, views.length - 1))];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const nextInView = entry.isIntersecting;
          if (nextInView && !wasInViewRef.current && !isAdminRef.current) {
            setActiveIndex(0);
          }
          wasInViewRef.current = nextInView;
          setInView(nextInView);
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSaveSlide = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlide) return;

    updateContent((prev) => {
      const exists = prev.villaViews.some((v) => v.id === editingSlide.id);
      const nextViews = exists
        ? prev.villaViews.map((v) => (v.id === editingSlide.id ? editingSlide : v))
        : [...prev.villaViews, editingSlide];
      return { ...prev, villaViews: nextViews };
    });
    setEditingSlide(null);
  };

  const handleDeleteCurrent = () => {
    if (!currentView || views.length <= 1) return;
    updateContent((prev) => ({
      ...prev,
      villaViews: prev.villaViews.filter((v) => v.id !== currentView.id),
    }));
    setActiveIndex(0);
  };

  return (
    <section
      id="villa-views"
      ref={sectionRef}
      aria-label="Views of Nestovilla"
      className="relative h-[100dvh] w-full overflow-hidden"
    >
      <HeroCarousel
        items={views}
        index={activeIndex}
        onIndexChange={setActiveIndex}
        autoplay={inView && !isAdmin}
        autoplayDelay={2200}
      />

      {/* Admin Controls Overlay (visible only in Admin Mode) */}
      {isAdmin && currentView && (
        <div className="absolute bottom-20 left-6 z-40 flex flex-wrap items-center gap-2 sm:bottom-24 sm:left-10">
          <button
            type="button"
            onClick={() => setEditingSlide({ ...currentView })}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF5EB] px-3.5 py-1.5 font-serif-luxury text-xs font-medium text-[#352D25] shadow-lg transition-colors hover:bg-[#42452C] hover:text-[#FAF5EB]"
          >
            <Pencil className="h-3.5 w-3.5" />
            <span>Edit Slide</span>
          </button>

          <AdminImageButton
            label="Change Photo"
            onUploaded={(url) =>
              updateContent((prev) => ({
                ...prev,
                villaViews: prev.villaViews.map((v) =>
                  v.id === currentView.id ? { ...v, image: url } : v
                ),
              }))
            }
          />

          <button
            type="button"
            onClick={() =>
              setEditingSlide({
                id: `view-${Date.now()}`,
                title: "New Villa\nView",
                image: currentView.image,
                credit: `VIEWS OF NESTOVILLA · 0${views.length + 1}`,
                meta: ["ECR CHENNAI", "PRIVATE VILLA"],
                accent: "#42452C",
              })
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-[#858A53] px-3.5 py-1.5 font-serif-luxury text-xs text-[#FAF5EB] shadow-lg transition-colors hover:bg-[#42452C]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Slide</span>
          </button>

          {views.length > 1 && (
            <button
              type="button"
              onClick={handleDeleteCurrent}
              aria-label="Delete current slide"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-red-600/90 text-white shadow-lg transition-colors hover:bg-red-700"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}

      {/* Slide Editor Modal */}
      {editingSlide && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#352D25]/65 px-6 backdrop-blur-xs"
        >
          <form
            onSubmit={handleSaveSlide}
            className="stationery-card relative w-full max-w-md border border-[#E6D6BC] p-6 text-[#352D25] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setEditingSlide(null)}
              className="absolute right-4 top-4 text-[#858A53] hover:text-[#42452C]"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="font-handwritten text-3xl text-[#42452C]">
              Edit Villa View Slide
            </h3>

            <div className="mt-4 space-y-3">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#858A53]">
                  Title (use Enter for 2 lines)
                </label>
                <textarea
                  rows={2}
                  required
                  value={editingSlide.title}
                  onChange={(e) =>
                    setEditingSlide({ ...editingSlide, title: e.target.value })
                  }
                  className="mt-1 w-full rounded-sm border border-[#E6D6BC] bg-[#F2E8D8]/50 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#858A53]">
                  Credit Label
                </label>
                <input
                  type="text"
                  value={editingSlide.credit}
                  onChange={(e) =>
                    setEditingSlide({ ...editingSlide, credit: e.target.value })
                  }
                  className="mt-1 w-full rounded-sm border border-[#E6D6BC] bg-[#F2E8D8]/50 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#858A53]">
                  Tags (comma separated)
                </label>
                <input
                  type="text"
                  value={editingSlide.meta.join(", ")}
                  onChange={(e) =>
                    setEditingSlide({
                      ...editingSlide,
                      meta: e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className="mt-1 w-full rounded-sm border border-[#E6D6BC] bg-[#F2E8D8]/50 px-3 py-2 text-sm"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <AdminImageButton
                  label="Upload New Image"
                  onUploaded={(url) =>
                    setEditingSlide({ ...editingSlide, image: url })
                  }
                />
                <button
                  type="submit"
                  className="rounded-md bg-[#42452C] px-5 py-2 font-serif-luxury text-xs text-[#FAF5EB] hover:bg-[#A46B43]"
                >
                  Apply Slide
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
