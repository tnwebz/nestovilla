"use client";

import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";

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
 */
export function FooterSection() {
  const socials = [
    {
      label: "WhatsApp",
      href: "https://wa.me/919876543210",
      icon: WhatsAppIcon,
      color: "text-[#42452C] hover:text-[#25D366]",
    },
    {
      label: "Instagram",
      href: "https://instagram.com",
      icon: InstagramIcon,
      color: "text-[#A46B43] hover:text-[#42452C]",
    },
    {
      label: "Facebook",
      href: "https://facebook.com",
      icon: FacebookIcon,
      color: "text-[#42452C] hover:text-[#A46B43]",
    },
    {
      label: "Email",
      href: "mailto:hello@nestovilla.in",
      icon: Mail,
      color: "text-[#A46B43] hover:text-[#42452C]",
    },
  ];

  return (
    <footer
      aria-label="Nestovilla Footer"
      className="crumpled-paper-dark relative w-full overflow-hidden border-t border-[#42452C]/20 pt-16 text-[#352D25] shadow-[inset_0_12px_28px_rgba(53,45,37,0.08)] sm:pt-20"
    >
      {/* Top-left botanical leaves */}
      <svg
        viewBox="0 0 160 120"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -left-3 -top-3 z-10 h-24 w-32 text-[#858A53]/75 sm:h-32 sm:w-40"
      >
        <path d="M8 8 C36 32, 68 58, 98 84" stroke="#42452C" strokeWidth="1.8" />
        <ellipse cx="28" cy="24" rx="11" ry="4" transform="rotate(-35 28 24)" fill="currentColor" />
        <ellipse cx="48" cy="40" rx="11" ry="4" transform="rotate(20 48 40)" fill="#42452C" opacity="0.85" />
        <ellipse cx="64" cy="56" rx="10" ry="4" transform="rotate(-30 64 56)" fill="currentColor" />
      </svg>

      {/* Top-right palm frond */}
      <svg
        viewBox="0 0 160 120"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-2 z-10 h-28 w-36 text-[#858A53]/75 sm:h-36 sm:w-44"
      >
        <path
          d="M150 10 C115 36, 78 60, 32 82 M138 22 C102 24, 68 32, 34 46 M124 34 C90 48, 62 68, 36 92"
          stroke="currentColor"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Main Footer Content */}
      <div className="relative z-20 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 pb-16 sm:px-10 lg:grid-cols-12 lg:px-12">
        {/* Left: Brand Identity & Direct Contact */}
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
                NESTOVILLA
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
                embrace our warmth
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-lg font-serif-luxury text-base italic leading-relaxed text-[#352D25]/90">
            A private villa retreat on ECR, Chennai, designed for slow living,
            warm hospitality and memorable coastal escapes.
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
                ECR, Chennai, Tamil Nadu, India &bull; Available for enquiries &amp; reservations
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href="tel:+919876543210"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#A46B43]"
              >
                <Phone className="h-4 w-4 text-[#42452C]" aria-hidden="true" />
                <span>Primary: +91 98765 43210</span>
              </a>
              <span className="hidden text-[#42452C]/35 sm:inline">|</span>
              <a
                href="mailto:hello@nestovilla.in"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#A46B43]"
              >
                <Mail className="h-4 w-4 text-[#A46B43]" aria-hidden="true" />
                <span>Email: hello@nestovilla.in</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right: "CONNECT WITH US" Torn-Paper Card + Coastal Sketch */}
        <div className="relative flex flex-col items-center lg:col-span-5">
          {/* "CONNECT WITH US" label */}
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

          {/* Torn-paper social icons card */}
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

          {/* Coastal sunset & palm sketch below social card */}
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

      {/* Bottom Olive Torn-Paper Copyright Bar */}
      <div
        className="relative z-20 bg-[#42452C] px-6 py-5 text-[#FAF5EB] sm:px-10 lg:px-12"
        style={{
          clipPath:
            "polygon(0% 10%, 10% 0%, 24% 8%, 40% 2%, 58% 9%, 74% 1%, 90% 8%, 100% 2%, 100% 100%, 0% 100%)",
        }}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 pt-1 font-serif-luxury text-xs tracking-[0.06em] sm:flex-row sm:text-sm">
          <p>&copy; 2026 Nestovilla. All rights reserved.</p>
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
