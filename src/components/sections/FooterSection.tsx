"use client";

import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { useCms } from "@/context/CmsContext";
import { EditableText } from "@/components/admin/AdminControls";

function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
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
 * Handcrafted Scrapbook Footer for Nestovilla (ECR, Chennai)
 * All information & social links editable in On-Page Admin Mode.
 */
export function FooterSection() {
  const { content, isAdmin, updateContent } = useCms();
  const f = content.footer;

  const setField = (field: keyof typeof f, value: string) =>
    updateContent((prev) => ({
      ...prev,
      footer: { ...prev.footer, [field]: value },
    }));

  const socials = [
    {
      label: "WhatsApp",
      href: f.whatsappUrl,
      icon: WhatsAppIcon,
      color: "text-[#42452C] hover:text-[#25D366]",
    },
    {
      label: "Instagram",
      href: f.instagramUrl,
      icon: InstagramIcon,
      color: "text-[#A46B43] hover:text-[#42452C]",
    },
    {
      label: "Facebook",
      href: f.facebookUrl,
      icon: FacebookIcon,
      color: "text-[#42452C] hover:text-[#A46B43]",
    },
    {
      label: "Email",
      href: f.emailHref,
      icon: Mail,
      color: "text-[#A46B43] hover:text-[#42452C]",
    },
  ];

  return (
    <footer
      aria-label="Nestovilla Footer"
      className="crumpled-paper-dark relative w-full overflow-hidden border-t border-[#42452C]/20 pt-16 text-[#352D25] shadow-[inset_0_12px_28px_rgba(53,45,37,0.08)] sm:pt-20"
    >
      <img
        src="/images/pattern (2).png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-4 z-10 h-36 w-28 -rotate-[8deg] object-contain opacity-50 mix-blend-multiply sm:h-44 sm:w-36"
      />

      <div className="relative z-20 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 pb-16 sm:px-10 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-5">
            <img
              src="/images/logo.png"
              alt="Nestovilla Crest"
              className="h-20 w-20 object-contain sm:h-24 sm:w-24"
            />
            <div className="hidden h-16 w-px bg-[#42452C]/25 sm:block" />
            <div>
              <p className="font-serif-luxury text-3xl tracking-[0.06em] text-[#42452C] sm:text-4xl">
                <EditableText
                  value={f.brandName}
                  onChange={(v) => setField("brandName", v)}
                />
              </p>
              <svg
                viewBox="0 0 120 14"
                fill="none"
                aria-hidden="true"
                className="-mt-1 h-3 w-28 text-[#858A53]"
              >
                <path
                  d="M4 6 C40 13, 82 13, 116 4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
              <p className="font-serif-luxury text-xs tracking-[0.26em] text-[#352D25]/80">
                <EditableText
                  value={f.brandTagline}
                  onChange={(v) => setField("brandTagline", v)}
                />
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-lg font-serif-luxury text-base italic leading-relaxed text-[#352D25]/90">
            <EditableText
              value={f.description}
              multiline
              onChange={(v) => setField("description", v)}
            />
          </p>

          <svg
            viewBox="0 0 240 10"
            fill="none"
            aria-hidden="true"
            className="mt-4 h-2.5 w-48 text-[#A46B43]/55"
          >
            <path d="M2 6 Q120 2 238 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>

          <div className="mt-4 space-y-2.5 font-serif-luxury text-sm text-[#352D25]">
            <p className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 text-[#A46B43]" aria-hidden="true" />
              <span>
                <EditableText
                  value={f.locationLine}
                  onChange={(v) => setField("locationLine", v)}
                />
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={f.phoneHref}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#A46B43]"
              >
                <Phone className="h-4 w-4 text-[#42452C]" aria-hidden="true" />
                <span>
                  Primary:{" "}
                  <EditableText
                    value={f.phoneDisplay}
                    onChange={(v) => setField("phoneDisplay", v)}
                  />
                </span>
              </a>
              <span className="hidden text-[#42452C]/35 sm:inline">|</span>
              <a
                href={f.emailHref}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#A46B43]"
              >
                <Mail className="h-4 w-4 text-[#A46B43]" aria-hidden="true" />
                <span>
                  Email:{" "}
                  <EditableText
                    value={f.emailDisplay}
                    onChange={(v) => setField("emailDisplay", v)}
                  />
                </span>
              </a>
            </div>
          </div>

          {isAdmin && (
            <div className="mt-5 grid grid-cols-1 gap-2 rounded-sm border border-[#42452C]/25 bg-[#FAF5EB]/70 p-3 sm:grid-cols-3">
              <div>
                <label className="block font-mono text-[9px] uppercase text-[#858A53]">
                  WhatsApp URL
                </label>
                <input
                  type="url"
                  value={f.whatsappUrl}
                  onChange={(e) => setField("whatsappUrl", e.target.value)}
                  className="mt-0.5 w-full border-b border-[#E6D6BC] bg-transparent text-xs focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-mono text-[9px] uppercase text-[#858A53]">
                  Instagram URL
                </label>
                <input
                  type="url"
                  value={f.instagramUrl}
                  onChange={(e) => setField("instagramUrl", e.target.value)}
                  className="mt-0.5 w-full border-b border-[#E6D6BC] bg-transparent text-xs focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-mono text-[9px] uppercase text-[#858A53]">
                  Facebook URL
                </label>
                <input
                  type="url"
                  value={f.facebookUrl}
                  onChange={(e) => setField("facebookUrl", e.target.value)}
                  className="mt-0.5 w-full border-b border-[#E6D6BC] bg-transparent text-xs focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>

        <div className="relative flex flex-col items-center lg:col-span-5">
          <div className="mb-3 flex items-center gap-3">
            <svg viewBox="0 0 24 14" fill="none" className="h-3 w-6 text-[#858A53]" aria-hidden="true">
              <path d="M22 7 C14 2, 6 3, 2 7 C6 11, 14 12, 22 7 Z" fill="currentColor" />
            </svg>
            <span className="masking-tape px-5 py-1 font-serif-luxury text-[11px] font-medium uppercase tracking-[0.22em] text-[#352D25]">
              CONNECT WITH US
            </span>
            <svg viewBox="0 0 24 14" fill="none" className="h-3 w-6 text-[#858A53]" aria-hidden="true">
              <path d="M2 7 C10 2, 18 3, 22 7 C18 11, 10 12, 2 7 Z" fill="currentColor" />
            </svg>
          </div>

          <div
            className="stationery-card relative z-20 grid w-full max-w-md grid-cols-4 divide-x divide-[#42452C]/15 px-3 py-5 shadow-[0_14px_30px_rgba(53,45,37,0.14)]"
            style={{
              clipPath:
                "polygon(0% 3%, 14% 0%, 34% 4%, 56% 0%, 78% 3%, 100% 1%, 99% 50%, 100% 97%, 82% 99%, 56% 96%, 30% 100%, 6% 97%, 0% 99%, 1% 50%)",
            }}
          >
            {socials.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={item.label}
                  className={`group flex flex-col items-center justify-center gap-1.5 px-2 py-1 transition-transform duration-300 hover:-translate-y-0.5 ${item.color}`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-serif-luxury text-xs text-[#352D25]">
                    {item.label}
                  </span>
                </a>
              );
            })}
          </div>

          <svg
            viewBox="0 0 320 90"
            fill="none"
            aria-hidden="true"
            className="mt-4 h-20 w-72 text-[#A46B43]/45 sm:w-80"
          >
            <circle cx="215" cy="54" r="14" fill="#E6D6BC" />
            <path d="M10 68 Q120 62 300 70 M40 76 Q150 72 260 77" stroke="currentColor" strokeWidth="1" />
            <path d="M265 66 C264 46, 268 32, 272 20 M272 20 C260 15, 250 18, 244 24 M272 20 C282 14, 294 16, 300 24 M272 20 C284 24, 290 32, 292 40" stroke="#42452C" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
          </svg>
        </div>
      </div>

      <div
        className="relative z-20 bg-[#42452C] px-6 py-5 text-[#FAF5EB] sm:px-10 lg:px-12"
        style={{
          clipPath:
            "polygon(0% 10%, 10% 0%, 24% 8%, 40% 2%, 58% 9%, 74% 1%, 90% 8%, 100% 2%, 100% 100%, 0% 100%)",
        }}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 pt-1 font-serif-luxury text-xs tracking-[0.06em] sm:flex-row sm:text-sm">
          <p>
            <EditableText
              value={f.copyright}
              onChange={(v) => setField("copyright", v)}
            />
          </p>
          <div className="flex flex-wrap items-center gap-4 text-[#FAF5EB]/90">
            <a href="#top" className="hover:text-[#E6D6BC]">
              Privacy Policy
            </a>
            <span className="opacity-40">|</span>
            <a href="#top" className="hover:text-[#E6D6BC]">
              Terms
            </a>
            <span className="opacity-40">|</span>
            <span className="italic text-[#E6D6BC]">Designed with warmth.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
