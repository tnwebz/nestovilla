"use client";

import React, { useEffect, useRef, useState } from "react";
import { VillaVideoAsset } from "@/config/media";

interface CinematicVideoProps {
  asset: VillaVideoAsset;
  className?: string;
  isActive?: boolean;
  isMuted?: boolean;
  priority?: boolean;
  loop?: boolean;
}

/**
 * Optimised full-bleed cinematic HTML5 video player.
 * - Selects desktopMp4 (>= 768px) or mobileMp4 (< 768px) dynamically
 * - Automatically pauses when scrolled out of viewport
 * - Maintains natural proportions with object-fit: cover
 */
export function CinematicVideo({
  asset,
  className = "",
  isActive = true,
  isMuted = true,
  priority = false,
  loop = true,
}: CinematicVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const videoSrc =
    isMobile && asset.mobileMp4 ? asset.mobileMp4 : asset.desktopMp4;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
  }, [isMuted]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.load();
    video.muted = isMuted;
    if (isActive) {
      video.play().catch(() => {});
    }
  }, [videoSrc, isActive, isMuted]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && isActive) {
            video.play().catch(() => {
              // Ignore autoplay block if browser policy intervenes
            });
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.05 }
    );

    observer.observe(video);

    if (isActive) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }

    return () => {
      observer.disconnect();
    };
  }, [isActive]);

  return (
    <video
      ref={videoRef}
      src={videoSrc}
      className={`h-full w-full object-cover ${className}`}
      autoPlay
      muted={isMuted}
      loop={loop}
      playsInline
      preload={priority ? "auto" : "metadata"}
      poster={asset.poster}
      aria-label={asset.alt}
    />
  );
}
