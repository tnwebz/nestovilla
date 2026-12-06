"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Pencil, Trash2 } from "lucide-react";
import {
  buildDirectionsUrl,
  type AttractionItem,
} from "@/config/attractions";
import { useCms } from "@/context/CmsContext";
import { AdminImageButton } from "@/components/admin/AdminControls";

interface AttractionCardProps {
  attraction: AttractionItem;
  className?: string;
  compactMobile?: boolean;
  index?: number;
  onEdit?: (attraction: AttractionItem) => void;
  onDelete?: (id: string) => void;
  onImageUploaded?: (id: string, url: string) => void;
}

/**
 * Reusable Bento Attraction Card
 * Supports on-page Admin edit, Cloudinary photo upload, and delete.
 */
export function AttractionCard({
  attraction,
  className = "",
  compactMobile = false,
  index = 0,
  onEdit,
  onDelete,
  onImageUploaded,
}: AttractionCardProps) {
  const { isAdmin } = useCms();
  const reduced = useReducedMotion();
  const directionsUrl = buildDirectionsUrl(attraction.destination);

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={
        reduced
          ? { duration: 0 }
          : {
              duration: 0.6,
              delay: Math.min(index * 0.08, 0.35),
              ease: [0.22, 1, 0.36, 1],
            }
      }
      className={`group relative overflow-hidden rounded-2xl bg-[#352D25] shadow-[0_14px_34px_rgba(53,45,37,0.16)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(53,45,37,0.24)] ${className}`}
    >
      {/* Admin Floating Controls */}
      {isAdmin && (
        <div className="absolute right-3 top-3 z-30 flex items-center gap-1.5">
          {onImageUploaded && (
            <AdminImageButton
              label="Photo"
              onUploaded={(url) => onImageUploaded(attraction.id, url)}
            />
          )}
          {onEdit && (
            <button
              type="button"
              aria-label={`Edit ${attraction.name}`}
              onClick={() => onEdit(attraction)}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF5EB] text-[#352D25] shadow-md hover:bg-[#42452C] hover:text-[#FAF5EB]"
            >
              <Pencil className="h-3 w-3" />
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              aria-label={`Delete ${attraction.name}`}
              onClick={() => onDelete(attraction.id)}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-red-600/90 text-white shadow-md hover:bg-red-700"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          )}
        </div>
      )}

      {/* Full-bleed attraction photograph */}
      <img
        src={attraction.image}
        alt={attraction.alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Subtle dark gradient overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211B15]/90 via-[#211B15]/35 to-transparent transition-opacity duration-500 group-hover:from-[#211B15]/95"
      />

      {/* Content directly over the image */}
      <div
        className={`relative z-10 flex h-full flex-col justify-end ${
          compactMobile ? "p-3.5 sm:p-6" : "p-5 sm:p-6"
        }`}
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#E6D6BC] sm:text-[10px]">
          {attraction.category}
        </span>

        <h3
          className={`mt-1 font-serif-luxury font-medium leading-tight text-[#FAF5EB] ${
            compactMobile
              ? "text-base sm:text-xl lg:text-2xl"
              : "text-xl sm:text-2xl"
          }`}
        >
          {attraction.name}
        </h3>

        <p
          className={`mt-1.5 font-serif-luxury leading-snug text-[#FAF5EB]/85 ${
            compactMobile
              ? "hidden text-xs sm:line-clamp-2 sm:block sm:text-sm"
              : "line-clamp-2 text-xs sm:text-sm"
          }`}
        >
          {attraction.description}
        </p>

        <div className="mt-3 sm:mt-4">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Get driving directions from Nestovilla to ${attraction.name}`}
            className={`group/btn inline-flex items-center gap-1.5 rounded-full bg-[#FAF5EB] font-serif-luxury font-medium tracking-[0.03em] text-[#352D25] shadow-[0_6px_16px_rgba(0,0,0,0.22)] transition-all duration-300 hover:bg-[#42452C] hover:text-[#FAF5EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF5EB] ${
              compactMobile
                ? "px-3 py-1.5 text-[11px] sm:px-4 sm:py-2 sm:text-xs"
                : "px-4 py-2 text-xs sm:text-[13px]"
            }`}
          >
            <span>Direct Us</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 stroke-[1.7] transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
