"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { useCms } from "@/context/CmsContext";

/**
 * Phone Number Gate Modal
 * - Never shown on the first section (Hero) so initial arrival stays pure.
 * - Opens automatically when the user enters the second section (`#villa-views`).
 * - Intentionally has NO close button or backdrop dismiss: only closes once
 *   a valid phone number is entered and submitted.
 */
export function PhoneGateModal() {
  const { isAdmin, refreshLeads } = useCms();
  const [isOpen, setIsOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Do not re-open if already completed in this session
    if (
      typeof window !== "undefined" &&
      window.sessionStorage.getItem("nestovilla_phone_unlocked") === "1"
    ) {
      return;
    }

    const target = document.getElementById("about-us");
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsOpen(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = phone.trim();
    const digitsOnly = trimmed.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      setError("Please enter a valid 10-digit phone number to continue.");
      return;
    }

    setError("");
    setIsSubmitting(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: trimmed }),
      });
      if (isAdmin) {
        await refreshLeads();
      }
    } catch {
      // Allow visitor through even if network hiccups
    } finally {
      setIsSubmitting(false);
    }

    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("nestovilla_phone_unlocked", "1");
    }
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="phone-gate-heading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#352D25]/60 px-6 backdrop-blur-sm"
    >
      <div
        className="stationery-card relative w-full max-w-md px-8 pb-10 pt-10 text-center text-[#352D25] shadow-[0_24px_56px_rgba(53,45,37,0.28)] sm:px-10"
        style={{
          clipPath:
            "polygon(0% 1.5%, 14% 0%, 34% 1.8%, 56% 0%, 78% 1.6%, 100% 0.5%, 99% 30%, 100% 65%, 98.5% 99%, 75% 98%, 50% 100%, 22% 98.2%, 0% 99.5%, 1% 64%, 0% 30%)",
        }}
      >
        {/* Masking tape strip */}
        <div
          aria-hidden="true"
          className="masking-tape pointer-events-none absolute -top-3 left-1/2 z-20 h-6 w-24 -translate-x-1/2 -rotate-[2deg]"
        />

        <img
          src="/images/logo.png"
          alt="Nestovilla Crest"
          className="mx-auto h-16 w-16 object-contain"
        />

        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.26em] text-[#A46B43]">
          Private Sanctuary &middot; ECR Chennai
        </p>

        <h2
          id="phone-gate-heading"
          className="mt-2 font-handwritten text-4xl leading-tight text-[#42452C] sm:text-5xl"
        >
          Unlock the Villa Experience
        </h2>

        <p className="mt-3 font-serif-luxury text-sm leading-relaxed text-[#352D25]/80">
          Enter your phone number to continue exploring Nestovilla&apos;s private
          coastal spaces and receive bespoke availability.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-left">
          <div>
            <label
              htmlFor="gate-phone"
              className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#858A53]"
            >
              Phone Number
            </label>
            <div className="relative mt-1.5">
              <Phone
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#42452C]/70"
                aria-hidden="true"
              />
              <input
                id="gate-phone"
                name="phone"
                type="tel"
                required
                autoFocus
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (error) setError("");
                }}
                placeholder="+91 75588 15027"
                className="w-full rounded-sm border border-[#E6D6BC] bg-[#F2E8D8]/55 py-3 pl-10 pr-4 font-serif-luxury text-sm text-[#352D25] placeholder:text-[#352D25]/55 focus:border-[#42452C] focus:outline-none"
              />
            </div>
            {error && (
              <p className="mt-1.5 text-xs text-[#A46B43]" role="alert">
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#42452C] py-3 font-serif-luxury text-sm tracking-[0.08em] text-[#FAF5EB] shadow-[0_8px_20px_rgba(66,69,44,0.22)] transition-colors duration-300 hover:bg-[#A46B43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42452C]"
          >
            <span>Continue to Villa Views</span>
            <ArrowRight className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
}
