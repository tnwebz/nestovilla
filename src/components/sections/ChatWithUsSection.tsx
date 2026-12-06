"use client";

import React from "react";
import { Phone } from "lucide-react";
import { useCms } from "@/context/CmsContext";
import { EditableText } from "@/components/admin/AdminControls";

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.5c.3 1.8 2.2 3.7 4 4l1.2-1.2a.7.7 0 0 1 .8-.1l1.5.7a.7.7 0 0 1 .4.8c-.2 1-1.2 1.7-2.2 1.7-3.4 0-6.2-2.8-6.2-6.2 0-1 .7-2 1.7-2.2a.7.7 0 0 1 .8.4l.7 1.5a.7.7 0 0 1-.1.8L9.5 9.5z" />
    </svg>
  );
}

/**
 * Compact Full-Width "Chat With Us" Quick-Connect Strip
 * Editable in On-Page Admin Mode.
 */
export function ChatWithUsSection() {
  const { content, updateContent } = useCms();
  const cw = content.chatWithUs;

  const setField = (field: keyof typeof cw, value: string) =>
    updateContent((prev) => ({
      ...prev,
      chatWithUs: { ...prev.chatWithUs, [field]: value },
    }));

  return (
    <section
      id="chat-with-us"
      aria-label="Chat with Nestovilla"
      className="crumpled-paper relative w-full overflow-hidden py-8 text-[#352D25] sm:py-10"
    >
      <div
        className="stationery-card relative w-full shadow-[0_14px_32px_rgba(53,45,37,0.12)]"
        style={{
          clipPath:
            "polygon(0% 4%, 8% 0%, 18% 5%, 30% 1%, 44% 5%, 58% 0%, 72% 4%, 86% 1%, 96% 5%, 100% 2%, 100% 96%, 91% 100%, 78% 95%, 64% 99%, 49% 95%, 35% 100%, 20% 95%, 8% 99%, 0% 96%)",
        }}
      >
        <div
          aria-hidden="true"
          className="masking-tape pointer-events-none absolute -top-2.5 left-1/2 z-20 h-6 w-24 -translate-x-1/2 -rotate-[2deg]"
        />

        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-9 text-center sm:px-10 sm:py-10 md:flex-row md:text-left lg:px-12">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#A46B43]">
              <EditableText
                value={cw.label}
                onChange={(v) => setField("label", v)}
              />
            </span>
            <h2 className="mt-1 font-handwritten text-4xl leading-none text-[#42452C] sm:text-5xl">
              <EditableText
                value={cw.heading}
                onChange={(v) => setField("heading", v)}
              />
            </h2>
            <p className="mt-2 font-serif-luxury text-sm text-[#352D25]/80 sm:text-base">
              <EditableText
                value={cw.subtitle}
                onChange={(v) => setField("subtitle", v)}
              />
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <a
              href={`https://wa.me/${cw.whatsappNumber}?text=Hello%20Nestovilla%2C%20I%20would%20like%20to%20enquire%20about%20packages%20and%20pricing.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-lg bg-[#25D366] px-6 py-3 font-serif-luxury text-sm font-medium tracking-[0.04em] text-white shadow-[0_8px_18px_rgba(37,211,102,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1ebe5b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42452C]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>
                <EditableText
                  value={cw.whatsappText}
                  onChange={(v) => setField("whatsappText", v)}
                />
              </span>
            </a>

            <a
              href={`tel:${cw.phoneNumber}`}
              className="inline-flex items-center gap-2.5 rounded-lg bg-[#42452C] px-6 py-3 font-serif-luxury text-sm tracking-[0.04em] text-[#FAF5EB] shadow-[0_8px_18px_rgba(66,69,44,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A46B43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42452C]"
            >
              <Phone className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
              <span>
                <EditableText
                  value={cw.callText}
                  onChange={(v) => setField("callText", v)}
                />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
