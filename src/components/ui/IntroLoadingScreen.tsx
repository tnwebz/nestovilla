"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Full-Screen Intro Loading Screen
 * - Plays ONCE on `/` (home) during initial entry or full browser refresh.
 * - Uses `/images/loading-mobile.mp4` on mobile (<= 767px) and
 *   `/images/loading-screen.mp4` on desktop (>= 768px).
 * - Explicitly sets `muted` and `playsinline` DOM attributes before `play()`
 *   to avoid React's SSR `muted` attribute bug on mobile browsers.
 */
export function IntroLoadingScreen() {
  const pathname = usePathname();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [phase, setPhase] = useState<"playing" | "fading" | "done">(
    pathname === "/" ? "playing" : "done"
  );
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [videoReady, setVideoReady] = useState(false);

  const startFadeOut = () => {
    if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
    setPhase((prev) => (prev === "playing" ? "fading" : prev));
  };

  useEffect(() => {
    if (pathname !== "/") {
      setPhase("done");
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }

    const isMobile =
      window.innerWidth <= 767 ||
      window.matchMedia("(max-width: 767px)").matches;
    setVideoSrc(
      isMobile ? "/images/loading-mobile.mp4" : "/images/loading-screen.mp4"
    );
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/" || phase === "done") return;

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const safetyTimer = window.setTimeout(() => {
      startFadeOut();
    }, 12000);

    return () => {
      window.clearTimeout(safetyTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [phase, pathname]);

  useEffect(() => {
    if (!videoSrc || phase !== "playing") return;
    const video = videoRef.current;
    if (!video) return;

    // Ensure mobile browsers see muted + playsinline attributes before play()
    video.defaultMuted = true;
    video.muted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch((err: DOMException) => {
        if (err?.name === "NotAllowedError") {
          // Retry muted playback once on next frame before giving up
          requestAnimationFrame(() => {
            video.muted = true;
            video.play().catch(() => {
              startFadeOut();
            });
          });
        }
      });
    }
  }, [videoSrc, phase]);

  useEffect(() => {
    if (phase !== "fading") return;
    window.scrollTo(0, 0);
    const timer = window.setTimeout(() => {
      setPhase("done");
    }, 650);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      aria-label="Nestovilla intro"
      className={`fixed inset-0 z-[100] flex h-[100dvh] w-full items-center justify-center bg-[#F2E8D8] transition-opacity duration-700 ease-out ${
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Warm luxury crest placeholder shown until the intro video's first frame plays */}
      <div
        className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-500 ${
          videoReady ? "opacity-0" : "opacity-100"
        }`}
      >
        <img
          src="/images/logo.png"
          alt="Nestovilla"
          className="h-24 w-24 animate-pulse object-contain sm:h-28 sm:w-28"
        />
        <span className="mt-3 font-serif-luxury text-lg uppercase tracking-[0.26em] text-[#42452C] sm:text-xl">
          Nestovilla
        </span>
        <span className="mt-1 font-serif-luxury text-xs italic tracking-[0.2em] text-[#858A53]">
          embrace our warmth
        </span>
      </div>

      {videoSrc && (
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay
          muted
          playsInline
          preload="auto"
          onPlaying={() => setVideoReady(true)}
          onLoadedData={() => setVideoReady(true)}
          onEnded={startFadeOut}
          onError={startFadeOut}
          className={`relative z-10 h-full w-full object-cover transition-opacity duration-300 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
