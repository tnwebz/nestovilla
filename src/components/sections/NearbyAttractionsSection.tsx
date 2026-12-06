"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUp, Plus, X } from "lucide-react";
import { useCms } from "@/context/CmsContext";
import { AdminImageButton, EditableText } from "@/components/admin/AdminControls";
import type { CmsAttractionItem } from "@/types/cms";
import { AttractionCard } from "./AttractionCard";

/**
 * Nearby Attractions Bento Grid Section — Nestovilla ECR
 * Supports on-page Admin editing, Cloudinary image uploads, adding new places
 * with custom map destination links, and deleting places.
 */
export function NearbyAttractionsSection() {
  const { content, isAdmin, updateContent } = useCms();
  const [expanded, setExpanded] = useState(false);
  const [editingItem, setEditingItem] = useState<CmsAttractionItem | null>(
    null
  );
  const reduced = useReducedMotion();

  const na = content.nearbyAttractions;
  const featuredAttractions = na.items.filter((item) => item.featured);
  const additionalAttractions = na.items.filter((item) => !item.featured);

  const setHeaderField = (
    field: "label" | "heading" | "subtitle",
    value: string
  ) =>
    updateContent((prev) => ({
      ...prev,
      nearbyAttractions: { ...prev.nearbyAttractions, [field]: value },
    }));

  const handleSaveAttraction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    updateContent((prev) => {
      const exists = prev.nearbyAttractions.items.some(
        (a) => a.id === editingItem.id
      );
      const nextItems = exists
        ? prev.nearbyAttractions.items.map((a) =>
            a.id === editingItem.id ? editingItem : a
          )
        : [...prev.nearbyAttractions.items, editingItem];
      return {
        ...prev,
        nearbyAttractions: { ...prev.nearbyAttractions, items: nextItems },
      };
    });
    setEditingItem(null);
  };

  const handleDeleteAttraction = (id: string) => {
    updateContent((prev) => ({
      ...prev,
      nearbyAttractions: {
        ...prev.nearbyAttractions,
        items: prev.nearbyAttractions.items.filter((a) => a.id !== id),
      },
    }));
  };

  const handleImageUploaded = (id: string, url: string) => {
    updateContent((prev) => ({
      ...prev,
      nearbyAttractions: {
        ...prev.nearbyAttractions,
        items: prev.nearbyAttractions.items.map((a) =>
          a.id === id ? { ...a, image: url } : a
        ),
      },
    }));
  };

  return (
    <section
      id="nearby-attractions"
      aria-label="Explore the Neighbourhood"
      className="crumpled-paper relative w-full overflow-hidden py-16 text-[#352D25] sm:py-24"
    >
      <img
        src="/images/pattern (2).png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 -top-6 z-10 h-44 w-32 rotate-[12deg] object-contain opacity-40 mix-blend-multiply sm:h-56 sm:w-40"
      />
      <img
        src="/images/pattern (2).png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -right-6 z-10 h-44 w-32 -rotate-[10deg] object-contain opacity-40 mix-blend-multiply sm:h-56 sm:w-40"
      />

      <div className="relative z-20 mx-auto max-w-6xl px-5 sm:px-10 lg:px-12">
        {/* ================= HEADER ================= */}
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <div className="flex w-full max-w-sm items-center gap-4">
            <span className="h-px flex-1 bg-[#42452C]/35" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#42452C]">
              <EditableText
                value={na.label}
                onChange={(v) => setHeaderField("label", v)}
              />
            </span>
            <span className="h-px flex-1 bg-[#42452C]/35" aria-hidden="true" />
          </div>

          <h2 className="mt-4 font-handwritten text-5xl leading-none text-[#42452C] sm:text-6xl lg:text-[4.35rem]">
            <EditableText
              value={na.heading}
              onChange={(v) => setHeaderField("heading", v)}
            />
          </h2>

          <p className="mt-4 max-w-xl font-serif-luxury text-sm leading-relaxed text-[#352D25]/85 sm:text-base">
            <EditableText
              value={na.subtitle}
              multiline
              onChange={(v) => setHeaderField("subtitle", v)}
            />
          </p>

          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                setExpanded(true);
                setEditingItem({
                  id: `place-${Date.now()}`,
                  number: String(na.items.length + 1).padStart(2, "0"),
                  name: "New Coastal Place",
                  category: "Nature · Coastal",
                  description: "A serene destination near Nestovilla.",
                  address: "ECR, Tamil Nadu",
                  destination: "Alamparai Fort,Kottaikkadu,Tamil Nadu",
                  image: na.items[0]?.image || "/images/attractions/alamparai-fort.jpg",
                  alt: "Nearby attraction around Nestovilla ECR",
                  featured: false,
                });
              }}
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#858A53] px-4 py-2 font-serif-luxury text-xs text-[#FAF5EB] shadow-md transition-colors hover:bg-[#42452C]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add New Place</span>
            </button>
          )}
        </div>

        {/* ================= INITIAL FEATURED BENTO GRID ================= */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:mt-12 sm:gap-5 md:grid-cols-6">
          {featuredAttractions.map((attraction, idx) => {
            const gridSpan =
              idx < 2
                ? "col-span-2 md:col-span-3 h-[230px] sm:h-[290px] lg:h-[330px]"
                : idx < 4
                  ? "col-span-1 md:col-span-2 h-[225px] sm:h-[255px] lg:h-[275px]"
                  : "hidden md:block md:col-span-2 h-[220px] sm:h-[255px] lg:h-[275px]";

            return (
              <AttractionCard
                key={attraction.id}
                attraction={attraction}
                index={idx}
                compactMobile={idx === 2 || idx === 3}
                className={gridSpan}
                onEdit={(item) => setEditingItem({ ...item })}
                onDelete={handleDeleteAttraction}
                onImageUploaded={handleImageUploaded}
              />
            );
          })}
        </div>

        {/* ================= EXPANDABLE ADDITIONAL ATTRACTIONS ================= */}
        <AnimatePresence initial={false}>
          {(expanded || isAdmin) && additionalAttractions.length > 0 && (
            <motion.div
              id="additional-attractions-grid"
              initial={reduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
              }
              className="overflow-hidden"
            >
              <div className="mt-4 grid grid-cols-2 gap-4 pt-1 sm:mt-5 sm:gap-5 lg:grid-cols-4">
                {featuredAttractions[4] && (
                  <AttractionCard
                    key={`${featuredAttractions[4].id}-mobile`}
                    attraction={featuredAttractions[4]}
                    index={0}
                    compactMobile
                    className="h-[225px] md:hidden"
                    onEdit={(item) => setEditingItem({ ...item })}
                    onDelete={handleDeleteAttraction}
                    onImageUploaded={handleImageUploaded}
                  />
                )}
                {additionalAttractions.map((attraction, idx) => (
                  <AttractionCard
                    key={attraction.id}
                    attraction={attraction}
                    index={idx}
                    compactMobile
                    className="h-[225px] sm:h-[255px]"
                    onEdit={(item) => setEditingItem({ ...item })}
                    onDelete={handleDeleteAttraction}
                    onImageUploaded={handleImageUploaded}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ================= SEE MORE / SHOW LESS BUTTON ================= */}
        <div className="mt-9 flex justify-center sm:mt-11">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-controls="additional-attractions-grid"
            className="inline-flex items-center gap-2 rounded-full bg-[#42452C] px-7 py-3 font-serif-luxury text-sm tracking-[0.06em] text-[#FAF5EB] shadow-[0_10px_24px_rgba(66,69,44,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A46B43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42452C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2E8D8]"
          >
            <span>{expanded ? "Show Less" : "See More Places"}</span>
            {expanded ? (
              <ArrowUp className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
            ) : (
              <ArrowDown className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Place Add / Edit Modal */}
      {editingItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#352D25]/65 px-6 backdrop-blur-xs"
        >
          <form
            onSubmit={handleSaveAttraction}
            className="stationery-card relative w-full max-w-md border border-[#E6D6BC] p-6 text-[#352D25] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setEditingItem(null)}
              className="absolute right-4 top-4 text-[#858A53] hover:text-[#42452C]"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="font-handwritten text-3xl text-[#42452C]">
              Nearby Place Box
            </h3>

            <div className="mt-4 space-y-3">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#858A53]">
                  Place Name
                </label>
                <input
                  type="text"
                  required
                  value={editingItem.name}
                  onChange={(e) =>
                    setEditingItem({ ...editingItem, name: e.target.value })
                  }
                  className="mt-1 w-full rounded-sm border border-[#E6D6BC] bg-[#F2E8D8]/50 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#858A53]">
                  Category
                </label>
                <input
                  type="text"
                  required
                  value={editingItem.category}
                  onChange={(e) =>
                    setEditingItem({
                      ...editingItem,
                      category: e.target.value,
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
                  value={editingItem.description}
                  onChange={(e) =>
                    setEditingItem({
                      ...editingItem,
                      description: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded-sm border border-[#E6D6BC] bg-[#F2E8D8]/50 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#858A53]">
                  Map Destination (Address / Coordinates / Plus Code)
                </label>
                <input
                  type="text"
                  required
                  value={editingItem.destination}
                  onChange={(e) =>
                    setEditingItem({
                      ...editingItem,
                      destination: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded-sm border border-[#E6D6BC] bg-[#F2E8D8]/50 px-3 py-2 text-sm"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <AdminImageButton
                  label="Upload Photo"
                  onUploaded={(url) =>
                    setEditingItem({ ...editingItem, image: url })
                  }
                />
                <button
                  type="submit"
                  className="rounded-md bg-[#42452C] px-5 py-2 font-serif-luxury text-xs text-[#FAF5EB] hover:bg-[#A46B43]"
                >
                  Save Place
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
