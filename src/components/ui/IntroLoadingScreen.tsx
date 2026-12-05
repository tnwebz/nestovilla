"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Full-Screen Intro Loading Screen
 * - Plays ONCE on `/` (home) during initial entry or full browser refresh.
 * - Uses `/images/loading-mobile.mp4` on mobile (< 768px) and
 *   `/images/loading-screen.mp4` on desktop (>= 768px).
 * - Resets scroll position to top (`0, 0`) so once the intro completes,
 *   the Hero section is always shown first.
 */
export function IntroLoadingScreen() {
  const pathname = usePathname();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [phase, setPhase] = useState<"playing" | "fading" | "done">(
    pathname === "/" ? "playing" : "done"
  );
  const [videoSrc, setVideoSrc] = useState<string | null>(null);

  const startFadeOut = () => {
    if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
    setPhase((prev) => (prev === "playing" ? "fading" : prev));
  };

  // Determine desktop vs mobile video once on client mount before rendering <video>
  useEffect(() => {
    if (pathname !== "/") {
      setPhase("done");
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    setVideoSrc(
      isMobile ? "/images/loading-mobile.mp4" : "/images/loading-screen.mp4"
    );
  }, [pathname]);

  // Lock scroll & enforce safety fallback while intro is active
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

  // Trigger playback once <video> mounts with its resolved src
  useEffect(() => {
    if (!videoSrc || phase !== "playing") return;
    const video = videoRef.current;
    if (!video) return;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch((err: DOMException) => {
        // Only dismiss if browser strictly blocks autoplay (ignore AbortError)
        if (err?.name === "NotAllowedError") {
          startFadeOut();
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
      className={`fixed inset-0 z-[100] flex h-[100dvh] w-full items-center justify-center bg-[#352D25] transition-opacity duration-700 ease-out ${
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {videoSrc && (
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={startFadeOut}
          onError={startFadeOut}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}
