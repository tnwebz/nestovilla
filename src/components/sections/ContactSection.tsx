"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Mail, MapPin, Phone } from "lucide-react";

/**
 * Tropical hibiscus flower & olive leaves illustration overlapping the form card's bottom-left
 */
function HibiscusIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none drop-shadow-[0_8px_14px_rgba(53,45,37,0.16)] ${className}`}
    >
      {/* Botanical leaves */}
      <path
        d="M68 88 C45 78, 22 86, 12 104 C34 108, 56 102, 68 88 Z"
        fill="#858A53"
      />
      <path
        d="M72 94 C54 110, 46 128, 52 144 C70 132, 76 112, 72 94 Z"
        fill="#42452C"
        opacity="0.88"
      />
      <path
        d="M84 94 C78 116, 86 134, 102 144 C106 124, 98 106, 84 94 Z"
        fill="#858A53"
      />
      <path
        d="M92 86 C112 96, 134 94, 150 82 C132 72, 110 74, 92 86 Z"
        fill="#42452C"
        opacity="0.85"
      />
      <path
        d="M84 48 C96 30, 110 18, 124 14 C118 32, 104 46, 84 48 Z"
        fill="#858A53"
      />

      {/* Coral-terracotta hibiscus petals */}
      <path
        d="M74 62 C52 44, 54 22, 74 22 C90 22, 92 44, 74 62 Z"
        fill="#E07D60"
      />
      <path
        d="M74 62 C44 58, 34 38, 48 26 C62 18, 72 42, 74 62 Z"
        fill="#EA9378"
      />
      <path
        d="M74 62 C46 72, 42 94, 58 98 C74 100, 78 80, 74 62 Z"
        fill="#D66D52"
      />
      <path
        d="M74 62 C88 84, 112 82, 112 64 C112 48, 92 48, 74 62 Z"
        fill="#EA9378"
      />
      <path
        d="M74 62 C94 46, 112 30, 96 18 C82 10, 74 36, 74 62 Z"
        fill="#E07D60"
      />

      {/* Center stamen */}
      <circle cx="74" cy="60" r="6" fill="#A46B43" />
      <path
        d="M74 60 L60 44"
        stroke="#FAF5EB"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="59" cy="43" r="2.5" fill="#E5A93B" />
      <circle cx="63" cy="40" r="2" fill="#E5A93B" />
    </svg>
  );
}

/**
 * Coastal lighthouse & shoreline pen-and-ink sketch in bottom-right corner
 */
function CoastalLighthouseSketch({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none text-[#42452C]/40 ${className}`}
    >
      {/* Horizon & gentle sea ripples */}
      <path
        d="M0 104 H350 M40 110 H240 M90 115 H190"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      {/* Rocky headland */}
      <path
        d="M95 104 C120 92, 155 82, 195 86 C225 89, 255 76, 290 78 C318 80, 340 94, 352 104"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      {/* Cottage & lighthouse */}
      <rect x="275" y="64" width="22" height="14" stroke="currentColor" strokeWidth="1.1" />
      <path d="M272 64 L286 55 L300 64" stroke="currentColor" strokeWidth="1.1" />
      <path
        d="M300 78 L304 34 H316 L320 78"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <rect x="303" y="25" width="14" height="9" stroke="currentColor" strokeWidth="1.1" />
      <path d="M301 25 L310 17 L319 25" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

/**
 * Handcrafted Scrapbook "Get In Touch / Let's Plan Your Stay!" Contact Section
 * Uses the Warm Organic Luxury palette (#F2E8D8, #FAF5EB, #42452C, #858A53, #A46B43, #352D25, #E6D6BC).
 */
export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const contactItems = [
    {
      icon: Phone,
      label: "+91 98765 43210",
      href: "tel:+919876543210",
      rotate: "-rotate-[1deg]",
    },
    {
      icon: Mail,
      label: "hello@nestovilla.in",
      href: "mailto:hello@nestovilla.in",
      rotate: "rotate-[0.6deg]",
    },
    {
      icon: MapPin,
      label: "ECR, Chennai – 603104",
      href: "#top",
      rotate: "-rotate-[0.8deg]",
    },
  ];

  return (
    <section
      id="contact"
      aria-label="Contact Nestovilla"
      className="crumpled-paper relative w-full overflow-hidden py-20 text-[#352D25] sm:py-28 lg:py-32"
    >
      {/* Top-right vintage palm illustration */}
      <img
        src="/images/pattern (2).png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-6 z-10 h-44 w-36 -rotate-[12deg] object-contain opacity-50 mix-blend-multiply sm:h-56 sm:w-44"
      />

      {/* Subtle polaroid edge peeking from far left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 bottom-24 hidden h-44 w-20 rotate-[6deg] bg-[#FAF5EB] p-2 shadow-[0_12px_28px_rgba(53,45,37,0.16)] xl:block"
      >
        <div className="h-full w-full bg-[#E6D6BC]" />
      </div>

      {/* Bottom-right coastal lighthouse pen-and-ink sketch */}
      <CoastalLighthouseSketch className="absolute bottom-0 right-4 z-0 h-24 w-72 sm:right-10 sm:h-28 sm:w-96" />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* ================= LEFT EDITORIAL & CONTACT STRIPS ================= */}
        <div className="flex flex-col items-start lg:col-span-6">
          {/* "GET IN TOUCH" taped label */}
          <span className="masking-tape -rotate-[2deg] px-5 py-1.5 font-serif-luxury text-xs font-medium uppercase tracking-[0.22em] text-[#352D25]">
            GET IN TOUCH
          </span>

          {/* Expressive handwritten heading */}
          <div className="relative mt-5 -rotate-[3deg]">
            <h2 className="font-handwritten text-6xl leading-[0.88] text-[#42452C] sm:text-7xl lg:text-[5rem]">
              Let&apos;s Plan
              <br />
              Your Stay!
            </h2>

            {/* Little celebratory hand-drawn accent ticks */}
            <svg
              viewBox="0 0 36 32"
              fill="none"
              aria-hidden="true"
              className="absolute -right-8 top-4 h-7 w-8 text-[#42452C]"
            >
              <path
                d="M4 16 L12 6 M14 20 L26 14 M18 28 L30 27"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>

            {/* Curved olive underline */}
            <svg
              viewBox="0 0 240 22"
              fill="none"
              aria-hidden="true"
              className="mt-1 h-4 w-52 text-[#42452C]/80 sm:w-64"
            >
              <path
                d="M6 18 C78 6, 158 3, 232 8"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="mt-6 max-w-md font-serif-luxury text-base leading-relaxed text-[#352D25] sm:text-lg">
            Have a question, a special request or ready to book your getaway?
            We&apos;d love to hear from you.
          </p>

          {/* 3 stacked torn-paper contact strips */}
          <div className="mt-8 flex w-full max-w-xs flex-col gap-3.5 sm:max-w-sm">
            {contactItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`stationery-card group flex items-center gap-4 px-5 py-3.5 text-[#352D25] shadow-[0_8px_20px_rgba(53,45,37,0.1)] transition-transform duration-300 hover:translate-x-1 ${item.rotate}`}
                  style={{
                    clipPath:
                      "polygon(0% 4%, 22% 0%, 48% 5%, 78% 1%, 100% 6%, 98% 52%, 100% 96%, 72% 99%, 44% 94%, 18% 100%, 0% 95%, 2% 48%)",
                  }}
                >
                  <Icon
                    className="h-4 w-4 shrink-0 stroke-[1.4] text-[#42452C] transition-colors group-hover:text-[#A46B43]"
                    aria-hidden="true"
                  />
                  <span className="font-serif-luxury text-base tracking-[0.02em]">
                    {item.label}
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        {/* ================= RIGHT TORN-PAPER MESSAGE CARD ================= */}
        <div className="relative mx-auto w-full max-w-md lg:col-span-6 lg:max-w-lg">
          {/* Angled masking tape holding the top of the card */}
          <div
            aria-hidden="true"
            className="masking-tape pointer-events-none absolute -top-4 left-1/3 z-30 h-8 w-28 -rotate-[8deg]"
            style={{
              clipPath:
                "polygon(2% 8%, 98% 2%, 100% 34%, 97% 66%, 99% 96%, 4% 94%, 0% 62%, 3% 30%)",
            }}
          />

          {/* Hibiscus flower & leaves overlapping bottom-left of form card */}
          <img
            src="/images/pattern (1).png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 -left-10 z-30 h-36 w-36 object-contain mix-blend-multiply sm:-bottom-14 sm:-left-14 sm:h-44 sm:w-44"
          />

          {/* Torn stationery card */}
          <div
            className="stationery-card relative z-20 px-7 pb-10 pt-10 shadow-[0_20px_48px_rgba(53,45,37,0.15)] sm:px-10 sm:pb-12 sm:pt-12"
            style={{
              clipPath:
                "polygon(0% 1%, 14% 0%, 32% 1.5%, 52% 0%, 74% 1.5%, 94% 0%, 100% 2%, 99% 22%, 100% 45%, 98.5% 70%, 100% 98%, 82% 99.5%, 60% 98%, 36% 100%, 14% 98.5%, 0% 99.5%, 1.5% 76%, 0% 50%, 1% 24%)",
            }}
          >
            <div className="text-center">
              <h3 className="font-handwritten text-3xl text-[#42452C] sm:text-4xl">
                Send us a Message
              </h3>
              <svg
                viewBox="0 0 180 12"
                fill="none"
                aria-hidden="true"
                className="mx-auto mt-0.5 h-2.5 w-40 text-[#42452C]/60"
              >
                <path
                  d="M6 8 C56 3, 124 2, 174 7"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {submitted ? (
              <div className="my-12 flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#42452C] text-[#FAF5EB]">
                  <Check className="h-5 w-5 stroke-[1.5]" />
                </div>
                <p className="mt-4 font-handwritten text-3xl text-[#42452C]">
                  Thank you, warm regards!
                </p>
                <p className="mt-2 max-w-xs font-serif-luxury text-sm text-[#352D25]/80">
                  Our Nestovilla ECR concierge has received your note and will
                  respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-xs uppercase tracking-[0.2em] text-[#A46B43] underline underline-offset-4"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-6 space-y-3.5"
              >
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  aria-label="Your Name"
                  placeholder="Your Name"
                  className="w-full rounded-sm border border-[#E6D6BC] bg-[#F2E8D8]/45 px-4 py-2.5 font-serif-luxury text-sm text-[#352D25] placeholder:text-[#352D25]/65 focus:border-[#42452C] focus:outline-none"
                />
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  required
                  aria-label="Phone Number"
                  placeholder="Phone Number"
                  className="w-full rounded-sm border border-[#E6D6BC] bg-[#F2E8D8]/45 px-4 py-2.5 font-serif-luxury text-sm text-[#352D25] placeholder:text-[#352D25]/65 focus:border-[#42452C] focus:outline-none"
                />
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  aria-label="Email Address"
                  placeholder="Email Address"
                  className="w-full rounded-sm border border-[#E6D6BC] bg-[#F2E8D8]/45 px-4 py-2.5 font-serif-luxury text-sm text-[#352D25] placeholder:text-[#352D25]/65 focus:border-[#42452C] focus:outline-none"
                />
                <select
                  id="contact-stay-type"
                  name="stayType"
                  required
                  aria-label="Type of Stay"
                  defaultValue=""
                  className="w-full rounded-sm border border-[#E6D6BC] bg-[#F2E8D8]/45 px-4 py-2.5 font-serif-luxury text-sm text-[#352D25] focus:border-[#42452C] focus:outline-none"
                >
                  <option value="" disabled>
                    Type of Stay (Friends or Family)
                  </option>
                  <option value="family">Family Stay</option>
                  <option value="friends">Friends Getaway</option>
                  <option value="celebration">Private Celebration</option>
                </select>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-from-date"
                      className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#858A53]"
                    >
                      From Date
                    </label>
                    <input
                      id="contact-from-date"
                      name="fromDate"
                      type="date"
                      required
                      className="w-full rounded-sm border border-[#E6D6BC] bg-[#F2E8D8]/45 px-3 py-2 font-serif-luxury text-sm text-[#352D25] focus:border-[#42452C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-to-date"
                      className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#858A53]"
                    >
                      To Date
                    </label>
                    <input
                      id="contact-to-date"
                      name="toDate"
                      type="date"
                      required
                      className="w-full rounded-sm border border-[#E6D6BC] bg-[#F2E8D8]/45 px-3 py-2 font-serif-luxury text-sm text-[#352D25] focus:border-[#42452C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2 text-center">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#42452C] px-9 py-3 font-serif-luxury text-sm tracking-[0.06em] text-[#FAF5EB] shadow-[0_8px_18px_rgba(66,69,44,0.22)] transition-all duration-300 hover:bg-[#A46B43] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42452C]"
                  >
                    <span>Send Message</span>
                    <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
