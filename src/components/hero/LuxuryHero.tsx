"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Volume2, VolumeX, X } from "lucide-react";
import { VILLA_VIDEOS } from "@/config/media";
import { CinematicVideo } from "./CinematicVideo";
import { EditorialComposition } from "./EditorialComposition";
import { HeroNavigation } from "./HeroNavigation";
import { ScrollIndicator } from "./ScrollIndicator";
import { SignatureLogo } from "./SignatureLogo";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Nestovilla Luxury Hero Section (Scroll-Driven GSAP Choreography)
 *
 * Pinned full-viewport hero scrubbed by GSAP ScrollTrigger across 5 seamless scenes:
 * - Scene A (0.0 - 1.8): Full-viewport cinematic villa opening + central signature
 * - Scene B (1.8 - 2.5): Smooth rectangular video contraction to right + white canvas reveal
 * - Scene C (2.5 - 5.0): Asymmetric editorial typography & dual horizontal video strips
 * - Scene D (5.0 - 6.5): Editorial exit + right-side floating suite frame expansion
 * - Scene E (6.5 - 7.5): Seamless return to full-screen cinematic mode & white navigation
 */
export function LuxuryHero() {
  const containerRef = useRef<HTMLElement | null>(null);

  const [isMuted, setIsMuted] = useState(true);
  const [isInViewport, setIsInViewport] = useState(true);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  // Pause videos when section is completely outside the viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsInViewport(entry.isIntersecting);
        });
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleScrollToEditorial = () => {
    window.scrollTo({
      top: Math.max(window.scrollY + 1500, 1500),
      behavior: "smooth",
    });
  };

  useGSAP(
    () => {
      const root = containerRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      // Reduced motion: static full-screen serene presentation
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(root, {
          "--nav-ink": "#ffffff",
          "--nav-muted": "rgba(255, 255, 255, 0.75)",
          "--nav-border": "rgba(255, 255, 255, 0.45)",
          "--nav-pill-bg": "rgba(255, 255, 255, 0.12)",
        });
        gsap.set('[data-gsap="main-video-frame"]', {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
        });
        gsap.set('[data-gsap="center-overlay"]', { opacity: 1, y: 0 });
      });

      // Desktop & Tablet (>= 768px): Full scroll-scrubbed 7.5-unit choreography
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          // Set initial resting state (Scene A at scroll = 0)
          gsap.set(root, {
            "--nav-ink": "#ffffff",
            "--nav-muted": "rgba(255, 255, 255, 0.72)",
            "--nav-border": "rgba(255, 255, 255, 0.45)",
            "--nav-pill-bg": "rgba(255, 255, 255, 0.12)",
          });
          gsap.set('[data-gsap="main-video-frame"]', {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
          });
          gsap.set('[data-gsap="clip-aerial"]', { opacity: 1 });
          gsap.set('[data-gsap="clip-poolside"]', { opacity: 0 });
          gsap.set('[data-gsap="clip-suite"]', { opacity: 0 });
          gsap.set('[data-gsap="center-overlay"]', { opacity: 1, y: 0 });
          gsap.set(
            [
              '[data-gsap="word-escape"]',
              '[data-gsap="word-beyond"]',
              '[data-gsap="word-discover"]',
              '[data-gsap="word-perfection"]',
            ],
            { yPercent: 105, opacity: 0 }
          );
          gsap.set(
            ['[data-gsap="strip-top-right"]', '[data-gsap="strip-mid-left"]'],
            { clipPath: "inset(0% 100% 0% 0%)", opacity: 1 }
          );

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "+=4200",
              scrub: 1,
              pin: true,
              anticipatePin: 1,
            },
            defaults: { ease: "power2.out" },
          });

          // SCENE A (0.0 - 1.8): Subtle crossfade aerial -> poolside
          tl.to(
            '[data-gsap="clip-aerial"]',
            { opacity: 0, duration: 0.6, ease: "power1.inOut" },
            0.85
          ).to(
            '[data-gsap="clip-poolside"]',
            { opacity: 1, duration: 0.6, ease: "power1.inOut" },
            0.85
          );

          // SCENE B (1.8 - 2.5): Contract full-screen video to right rectangle & reveal white canvas
          tl.to(
            '[data-gsap="center-overlay"]',
            { opacity: 0, y: -10, duration: 0.35, ease: "power2.out" },
            1.8
          )
            .to(
              '[data-gsap="main-video-frame"]',
              {
                clipPath: "inset(38% 0% 24% 52%)",
                duration: 0.7,
                ease: "power3.inOut",
              },
              1.8
            )
            .to(
              root,
              {
                "--nav-ink": "#42452C",
                "--nav-muted": "#858A53",
                "--nav-border": "rgba(66, 69, 44, 0.35)",
                "--nav-pill-bg": "rgba(250, 245, 235, 0.72)",
                duration: 0.55,
                ease: "power2.inOut",
              },
              1.85
            );

          // SCENE C (2.5 - 5.0): Editorial typography & horizontal video strips
          tl.to(
            '[data-gsap="main-video-frame"]',
            { opacity: 0, duration: 0.35, ease: "power1.out" },
            2.45
          )
            .set('[data-gsap="clip-poolside"]', { opacity: 0 }, 2.85)
            .set('[data-gsap="clip-suite"]', { opacity: 1 }, 2.85)
            .to(
              '[data-gsap="strip-top-right"]',
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.75,
                ease: "power3.out",
              },
              2.5
            )
            .to(
              '[data-gsap="word-escape"]',
              { yPercent: 0, opacity: 1, duration: 0.75, ease: "power3.out" },
              2.55
            )
            .to(
              '[data-gsap="word-beyond"]',
              { yPercent: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
              2.7
            )
            .to(
              '[data-gsap="strip-mid-left"]',
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.8,
                ease: "power3.out",
              },
              2.75
            )
            .to(
              '[data-gsap="word-discover"]',
              { yPercent: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
              2.9
            )
            .to(
              '[data-gsap="word-perfection"]',
              { yPercent: 0, opacity: 1, duration: 0.75, ease: "power3.out" },
              3.05
            );

          // SCENE D (5.0 - 6.5): Editorial exit & right-side suite frame expansion
          tl.to(
            [
              '[data-gsap="word-escape"]',
              '[data-gsap="word-beyond"]',
              '[data-gsap="word-discover"]',
              '[data-gsap="word-perfection"]',
            ],
            {
              yPercent: -105,
              opacity: 0,
              duration: 0.55,
              stagger: 0.04,
              ease: "power2.in",
            },
            5.0
          )
            .to(
              [
                '[data-gsap="strip-top-right"]',
                '[data-gsap="strip-mid-left"]',
              ],
              {
                clipPath: "inset(0% 0% 0% 100%)",
                duration: 0.6,
                ease: "power3.inOut",
              },
              5.05
            )
            .fromTo(
              '[data-gsap="main-video-frame"]',
              { clipPath: "inset(36% 0% 24% 48%)", opacity: 0 },
              {
                clipPath: "inset(36% 0% 24% 48%)",
                opacity: 1,
                duration: 0.45,
                ease: "power2.out",
                immediateRender: false,
              },
              5.3
            )
            .to(
              '[data-gsap="main-video-frame"]',
              {
                clipPath: "inset(14% 8% 12% 16%)",
                duration: 0.75,
                ease: "power2.inOut",
              },
              5.75
            );

          // SCENE E (6.5 - 7.5): Full-viewport expansion, logo & white nav return
          tl.to(
            '[data-gsap="main-video-frame"]',
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.65,
              ease: "power3.inOut",
            },
            6.5
          )
            .to(
              root,
              {
                "--nav-ink": "#ffffff",
                "--nav-muted": "rgba(255, 255, 255, 0.72)",
                "--nav-border": "rgba(255, 255, 255, 0.45)",
                "--nav-pill-bg": "rgba(255, 255, 255, 0.12)",
                duration: 0.5,
                ease: "power2.inOut",
              },
              6.55
            )
            .to(
              '[data-gsap="center-overlay"]',
              { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" },
              6.75
            );
        }
      );

      // Mobile (< 768px): Dedicated scroll-scrubbed simplified choreography
      mm.add(
        "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.set(root, {
            "--nav-ink": "#ffffff",
            "--nav-muted": "rgba(255, 255, 255, 0.72)",
            "--nav-border": "rgba(255, 255, 255, 0.45)",
            "--nav-pill-bg": "rgba(255, 255, 255, 0.12)",
          });
          gsap.set('[data-gsap="main-video-frame"]', {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
          });
          gsap.set('[data-gsap="clip-aerial"]', { opacity: 1 });
          gsap.set('[data-gsap="clip-poolside"]', { opacity: 0 });
          gsap.set('[data-gsap="clip-suite"]', { opacity: 0 });
          gsap.set('[data-gsap="center-overlay"]', { opacity: 1, y: 0 });
          gsap.set(
            [
              '[data-gsap="mobile-word-escape"]',
              '[data-gsap="mobile-word-beyond"]',
              '[data-gsap="mobile-word-discover"]',
              '[data-gsap="mobile-word-perfection"]',
            ],
            { yPercent: 105, opacity: 0 }
          );
          gsap.set(
            [
              '[data-gsap="mobile-strip-top"]',
              '[data-gsap="mobile-strip-mid"]',
            ],
            {
              clipPath: "inset(0% 100% 0% 0%)",
              opacity: 1,
            }
          );

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "+=1400",
              scrub: 0.6,
              pin: true,
              anticipatePin: 1,
            },
            defaults: { ease: "power2.out" },
          });

          // Scene A -> B
          tl.to(
            '[data-gsap="center-overlay"]',
            { opacity: 0, y: -8, duration: 0.35 },
            1.2
          )
            .to(
              '[data-gsap="main-video-frame"]',
              {
                clipPath: "inset(38% 6% 38% 6%)",
                opacity: 0,
                duration: 0.7,
                ease: "power3.inOut",
              },
              1.2
            )
            .to(
              root,
              {
                "--nav-ink": "#42452C",
                "--nav-muted": "#858A53",
                "--nav-border": "rgba(66, 69, 44, 0.35)",
                "--nav-pill-bg": "rgba(250, 245, 235, 0.72)",
                duration: 0.5,
              },
              1.25
            );

          // Scene C (Mobile asymmetric editorial)
          tl.set('[data-gsap="clip-aerial"]', { opacity: 0 }, 2.0)
            .set('[data-gsap="clip-suite"]', { opacity: 1 }, 2.0)
            .to(
              '[data-gsap="mobile-strip-top"]',
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.7,
                ease: "power3.out",
              },
              1.95
            )
            .to(
              '[data-gsap="mobile-word-escape"]',
              { yPercent: 0, opacity: 1, duration: 0.65 },
              2.0
            )
            .to(
              '[data-gsap="mobile-word-beyond"]',
              { yPercent: 0, opacity: 1, duration: 0.6 },
              2.15
            )
            .to(
              '[data-gsap="mobile-strip-mid"]',
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.75,
                ease: "power3.out",
              },
              2.25
            )
            .to(
              '[data-gsap="mobile-word-discover"]',
              { yPercent: 0, opacity: 1, duration: 0.6 },
              2.4
            )
            .to(
              '[data-gsap="mobile-word-perfection"]',
              { yPercent: 0, opacity: 1, duration: 0.65 },
              2.55
            );

          // Scene D -> E
          tl.to(
            [
              '[data-gsap="mobile-word-escape"]',
              '[data-gsap="mobile-word-beyond"]',
              '[data-gsap="mobile-word-discover"]',
              '[data-gsap="mobile-word-perfection"]',
            ],
            { yPercent: -105, opacity: 0, duration: 0.5, stagger: 0.04 },
            4.2
          )
            .to(
              [
                '[data-gsap="mobile-strip-top"]',
                '[data-gsap="mobile-strip-mid"]',
              ],
              {
                clipPath: "inset(0% 0% 0% 100%)",
                duration: 0.55,
                ease: "power3.inOut",
              },
              4.25
            )
            .fromTo(
              '[data-gsap="main-video-frame"]',
              { clipPath: "inset(38% 6% 38% 6%)", opacity: 0 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                opacity: 1,
                duration: 1.15,
                ease: "power3.inOut",
                immediateRender: false,
              },
              4.8
            )
            .to(
              root,
              {
                "--nav-ink": "#ffffff",
                "--nav-muted": "rgba(255, 255, 255, 0.72)",
                "--nav-border": "rgba(255, 255, 255, 0.45)",
                "--nav-pill-bg": "rgba(255, 255, 255, 0.12)",
                duration: 0.5,
              },
              5.65
            )
            .to(
              '[data-gsap="center-overlay"]',
              { opacity: 1, y: 0, duration: 0.5 },
              5.9
            );
        }
      );

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  const activePlayback = isInViewport;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!isInViewport || isMuted) {
      audio.pause();
    } else {
      audio.play().catch(() => {});
    }
  }, [isInViewport, isMuted]);

  return (
    <section
      id="top"
      ref={containerRef}
      aria-label="Nestovilla Luxury Coastal Villa Hero"
      className="crumpled-paper relative h-[100dvh] w-full overflow-hidden"
    >
      {/* Floating Minimal Navigation Header */}
      <HeroNavigation
        onBookNowClick={() => setEnquiryOpen(true)}
        onJournalClick={() => setEnquiryOpen(true)}
      />

      {/* Editorial White Canvas Layer (Scene C & D) */}
      <EditorialComposition isVisible={activePlayback} />

      {/* Main Cinematic Video Layer (Scenes A, B, D, E) */}
      <audio ref={audioRef} src="/images/audio.mp3" loop preload="auto" />
      <div
        data-gsap="main-video-frame"
        className="will-change-clip absolute inset-0 z-20 overflow-hidden bg-[#FAF9F7]"
      >
        {/* Layered villa clips for seamless crossfades without network flicker */}
        <div data-gsap="clip-aerial" className="absolute inset-0">
          <CinematicVideo
            asset={VILLA_VIDEOS.aerial}
            isActive={activePlayback}
            isMuted={true}
            priority
          />
        </div>
        <div data-gsap="clip-poolside" className="absolute inset-0 opacity-0">
          <CinematicVideo
            asset={VILLA_VIDEOS.poolside}
            isActive={activePlayback}
            isMuted={true}
            priority
          />
        </div>
        <div data-gsap="clip-suite" className="absolute inset-0 opacity-0">
          <CinematicVideo
            asset={VILLA_VIDEOS.suite}
            isActive={activePlayback}
            isMuted={true}
            priority
          />
        </div>

        {/* Subtle scrim solely to preserve white signature legibility */}
        <div
          className="pointer-events-none absolute inset-0 bg-black/[0.22]"
          aria-hidden="true"
        />

        {/* Top-right Audio Mute / Unmute toggle */}
        <button
          type="button"
          onClick={() => {
            setIsMuted((prev) => {
              const nextMuted = !prev;
              const audio = audioRef.current;
              if (audio) {
                if (nextMuted) {
                  audio.pause();
                } else {
                  audio.play().catch(() => {});
                }
              }
              return nextMuted;
            });
          }}
          aria-label={isMuted ? "Unmute hero video audio" : "Mute hero video audio"}
          className="pointer-events-auto absolute right-5 top-20 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/55 bg-black/25 text-white backdrop-blur-[2px] transition-all duration-300 hover:scale-105 hover:bg-black/45 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white sm:right-8 sm:top-24"
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
          )}
        </button>

        {/* Central Signature Logo + Discovery Message */}
        <div
          data-gsap="center-overlay"
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white"
        >

          <SignatureLogo size="lg" className="text-white" />

          <button
            type="button"
            onClick={handleScrollToEditorial}
            className="pointer-events-auto mt-7 text-xs font-medium uppercase leading-[1.85] tracking-[0.24em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] transition-opacity duration-300 hover:opacity-90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white sm:text-sm md:text-base"
          >
            SCROLL DOWN
            <br />
            TO START THE EXPERIENCE
          </button>
        </div>
      </div>

      {/* Corner Micro-Interactions */}
      <ScrollIndicator
        onEnquireClick={() => setEnquiryOpen(true)}
        onScrollClick={handleScrollToEditorial}
      />

      {/* Minimalist Private Enquiry / Reservation Modal */}
      {enquiryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Private Villa Enquiry"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-6 backdrop-blur-[2px]"
        >
          <div className="stationery-card relative w-full max-w-md border border-[#E6D6BC] p-8 text-[#352D25] shadow-2xl sm:p-10">
            <button
              type="button"
              onClick={() => setEnquiryOpen(false)}
              aria-label="Close enquiry dialog"
              className="absolute right-6 top-6 text-[#858A53] transition-colors hover:text-[#42452C]"
            >
              <X className="h-4 w-4 stroke-[1.25]" />
            </button>

            <p className="text-[10px] font-light uppercase tracking-[0.26em] text-[#A46B43]">
              Private Sanctuary · ECR Chennai
            </p>
            <h3 className="mt-2 font-handwritten text-4xl text-[#42452C]">
              Reserve Your Stay
            </h3>
            <p className="mt-3 text-xs font-light leading-relaxed text-[#352D25]/80">
              Nestovilla is available for exclusive full-villa buyouts and
              curated coastal retreats. Share your preferred dates with our
              private concierge.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setEnquiryOpen(false);
              }}
              className="mt-6 space-y-4"
            >
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#858A53]">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Aarav Krishnan"
                  className="mt-1 w-full border-b border-[#E6D6BC] bg-transparent py-2 text-xs font-light text-[#352D25] placeholder:text-[#858A53]/60 focus:border-[#42452C] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#858A53]">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="guest@domain.com"
                  className="mt-1 w-full border-b border-[#E6D6BC] bg-transparent py-2 text-xs font-light text-[#352D25] placeholder:text-[#858A53]/60 focus:border-[#42452C] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="mt-4 w-full rounded-full bg-[#42452C] py-2.5 text-[11px] font-light uppercase tracking-[0.22em] text-[#FAF5EB] transition-colors duration-300 hover:bg-[#A46B43]"
              >
                Request Availability
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
