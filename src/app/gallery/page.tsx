"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Pencil, Plus, Trash2, X } from "lucide-react";
import { useCms } from "@/context/CmsContext";
import { AdminImageButton } from "@/components/admin/AdminControls";
import type { GalleryPhotoItem } from "@/types/cms";

function GalleryContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { content, isAdmin, updateContent } = useCms();

  const categories = content.discoverSpaces.categories;
  const rawCategory = searchParams.get("category") ?? "all";
  const activeTab = categories.some((c) => c.slug === rawCategory)
    ? rawCategory
    : "all";

  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhotoItem | null>(
    null
  );
  const [editingPhoto, setEditingPhoto] = useState<GalleryPhotoItem | null>(
    null
  );

  const visibleCategories = useMemo(() => {
    if (activeTab === "all") return categories;
    return categories.filter((c) => c.slug === activeTab);
  }, [activeTab, categories]);

  const handleSelectTab = (slug: string) => {
    if (slug === "all") {
      router.replace("/gallery", { scroll: false });
    } else {
      router.replace(`/gallery?category=${slug}`, { scroll: false });
    }
  };

  const handleSavePhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPhoto) return;

    updateContent((prev) => {
      const exists = prev.galleryPhotos.some((p) => p.id === editingPhoto.id);
      const nextPhotos = exists
        ? prev.galleryPhotos.map((p) =>
            p.id === editingPhoto.id ? editingPhoto : p
          )
        : [...prev.galleryPhotos, editingPhoto];
      return { ...prev, galleryPhotos: nextPhotos };
    });
    setEditingPhoto(null);
  };

  const handleDeletePhoto = (id: string) => {
    updateContent((prev) => ({
      ...prev,
      galleryPhotos: prev.galleryPhotos.filter((p) => p.id !== id),
    }));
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

        <Link href="/" aria-label="Nestovilla Home">
          <img
            src="/images/logo.png"
            alt="Nestovilla Crest"
            className="h-12 w-12 object-contain"
          />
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
            Browse our private coastal sanctuary by space &mdash; from tranquil
            interiors to the waterfall garden and full estate views.
          </p>

          {/* Dynamic Category Filter Tabs */}
          <nav
            aria-label="Gallery categories"
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <button
              type="button"
              onClick={() => handleSelectTab("all")}
              className={`rounded-full px-6 py-2 font-serif-luxury text-xs uppercase tracking-[0.18em] transition-all duration-300 ${
                activeTab === "all"
                  ? "bg-[#42452C] text-[#FAF5EB] shadow-[0_8px_18px_rgba(66,69,44,0.22)]"
                  : "border border-[#42452C]/30 bg-[#FAF5EB]/70 text-[#42452C] hover:border-[#42452C]"
              }`}
            >
              All Spaces
            </button>
            {categories.map((cat) => {
              const isActive = activeTab === cat.slug;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectTab(cat.slug)}
                  className={`rounded-full px-6 py-2 font-serif-luxury text-xs uppercase tracking-[0.18em] transition-all duration-300 ${
                    isActive
                      ? "bg-[#42452C] text-[#FAF5EB] shadow-[0_8px_18px_rgba(66,69,44,0.22)]"
                      : "border border-[#42452C]/30 bg-[#FAF5EB]/70 text-[#42452C] hover:border-[#42452C]"
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Categorized Sections */}
        <div className="mt-14 space-y-20">
          {visibleCategories.map((cat) => {
            const photos = content.galleryPhotos.filter(
              (p) => p.category === cat.slug
            );

            return (
              <section key={cat.id} aria-label={`${cat.title} Gallery`}>
                <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#E6D6BC] pb-4 sm:flex-row sm:items-end">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#A46B43]">
                      Collection &middot; {photos.length} Photographs
                    </span>
                    <h2 className="mt-1 font-handwritten text-4xl text-[#42452C] sm:text-5xl">
                      {cat.title}
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <p className="max-w-md font-serif-luxury text-sm text-[#352D25]/80">
                      {cat.description}
                    </p>
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() =>
                          setEditingPhoto({
                            id: `photo-${Date.now()}`,
                            category: cat.slug,
                            title: `New ${cat.title} View`,
                            caption: "Added via Nestovilla Admin.",
                            src: cat.coverImage,
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#858A53] px-4 py-1.5 font-serif-luxury text-xs text-[#FAF5EB] shadow-md hover:bg-[#42452C]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add Photo</span>
                      </button>
                    )}
                  </div>
                </div>

                {photos.length === 0 ? (
                  <p className="font-serif-luxury text-sm italic text-[#352D25]/65">
                    No photographs in this category yet.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-9 sm:grid-cols-2">
                    {photos.map((photo, idx) => (
                      <div
                        key={photo.id}
                        className={`stationery-card group relative flex flex-col p-3 text-left shadow-[0_16px_36px_rgba(53,45,37,0.14)] transition-transform duration-500 hover:-translate-y-1 ${
                          idx % 2 === 0
                            ? "-rotate-[0.6deg]"
                            : "rotate-[0.6deg]"
                        }`}
                      >
                        <div
                          aria-hidden="true"
                          className="masking-tape pointer-events-none absolute -top-3 left-1/2 z-20 h-6 w-24 -translate-x-1/2"
                        />

                        {isAdmin && (
                          <div className="absolute right-5 top-5 z-30 flex items-center gap-1.5">
                            <AdminImageButton
                              label="Change"
                              onUploaded={(url) =>
                                updateContent((prev) => ({
                                  ...prev,
                                  galleryPhotos: prev.galleryPhotos.map((p) =>
                                    p.id === photo.id ? { ...p, src: url } : p
                                  ),
                                }))
                              }
                            />
                            <button
                              type="button"
                              aria-label={`Edit ${photo.title}`}
                              onClick={() => setEditingPhoto({ ...photo })}
                              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF5EB] text-[#352D25] shadow-md hover:bg-[#42452C] hover:text-[#FAF5EB]"
                            >
                              <Pencil className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              aria-label={`Delete ${photo.title}`}
                              onClick={() => handleDeletePhoto(photo.id)}
                              className="flex h-7 w-7 items-center justify-center rounded-full bg-red-600/90 text-white shadow-md hover:bg-red-700"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => setLightboxPhoto(photo)}
                          className="relative h-64 w-full overflow-hidden bg-[#E6D6BC] sm:h-72"
                        >
                          <img
                            src={photo.src}
                            alt={photo.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </button>

                        <div className="flex items-baseline justify-between px-2 pb-1 pt-3">
                          <div>
                            <h3 className="font-handwritten text-2xl text-[#42452C]">
                              {photo.title}
                            </h3>
                            <p className="mt-0.5 font-serif-luxury text-xs text-[#352D25]/75">
                              {photo.caption}
                            </p>
                          </div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#858A53]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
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
            className="stationery-card relative w-full max-w-4xl p-3 shadow-2xl sm:p-5"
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
                  {lightboxPhoto.category}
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

      {/* Admin Photo Editor Modal */}
      {editingPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#352D25]/65 px-6 backdrop-blur-xs"
        >
          <form
            onSubmit={handleSavePhoto}
            className="stationery-card relative w-full max-w-md border border-[#E6D6BC] p-6 text-[#352D25] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setEditingPhoto(null)}
              className="absolute right-4 top-4 text-[#858A53] hover:text-[#42452C]"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="font-handwritten text-3xl text-[#42452C]">
              Gallery Photo
            </h3>

            <div className="mt-4 space-y-3">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#858A53]">
                  Photo Title
                </label>
                <input
                  type="text"
                  required
                  value={editingPhoto.title}
                  onChange={(e) =>
                    setEditingPhoto({ ...editingPhoto, title: e.target.value })
                  }
                  className="mt-1 w-full rounded-sm border border-[#E6D6BC] bg-[#F2E8D8]/50 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#858A53]">
                  Caption
                </label>
                <textarea
                  rows={2}
                  required
                  value={editingPhoto.caption}
                  onChange={(e) =>
                    setEditingPhoto({
                      ...editingPhoto,
                      caption: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded-sm border border-[#E6D6BC] bg-[#F2E8D8]/50 px-3 py-2 text-sm"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <AdminImageButton
                  label="Upload Photo"
                  onUploaded={(url) =>
                    setEditingPhoto({ ...editingPhoto, src: url })
                  }
                />
                <button
                  type="submit"
                  className="rounded-md bg-[#42452C] px-5 py-2 font-serif-luxury text-xs text-[#FAF5EB] hover:bg-[#A46B43]"
                >
                  Save Photo
                </button>
              </div>
            </div>
          </form>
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
