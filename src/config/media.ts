export interface VillaVideoAsset {
  id: string;
  label: string;
  /** Desktop video path */
  desktopMp4: string;
  /** Optional dedicated mobile video path (< 768px) */
  mobileMp4?: string;
  poster: string;
  alt: string;
}

/**
 * Nestovilla ECR, Chennai — Hero Media Manifest
 */
export const VILLA_VIDEOS: Record<
  "aerial" | "poolside" | "coastline" | "architecture" | "suite",
  VillaVideoAsset
> = {
  aerial: {
    id: "aerial",
    label: "Hero Opening — Nestovilla ECR",
    desktopMp4: "/images/first-deskstop.mp4",
    mobileMp4: "/images/first-mobile.mp4",
    poster:
      "/images/drive-download-20261204T090424Z-1-001/resort-img (35).JPG",
    alt: "Nestovilla coastal sanctuary opening scene",
  },
  poolside: {
    id: "poolside",
    label: "Hero Transition — Nestovilla ECR",
    desktopMp4: "/images/sec-deskstop.mp4",
    mobileMp4: "/images/sec-mobile.mp4",
    poster:
      "/images/drive-download-20261204T090424Z-1-001/resort-img (1).JPG",
    alt: "Nestovilla coastal sanctuary grounds",
  },
  coastline: {
    id: "coastline",
    label: "Nestovilla Grounds — Upper Right Strip",
    desktopMp4: "/images/first-deskstop.mp4",
    mobileMp4: "/images/first-mobile.mp4",
    poster:
      "/images/drive-download-20261204T090424Z-1-001/resort-img (23).JPG",
    alt: "Nestovilla coastal sanctuary grounds",
  },
  architecture: {
    id: "architecture",
    label: "Nestovilla Architecture — Wide Strip",
    desktopMp4: "/images/sec-deskstop.mp4",
    mobileMp4: "/images/sec-mobile.mp4",
    poster:
      "/images/drive-download-20261204T090424Z-1-001/resort-img (52).JPG",
    alt: "Nestovilla coastal architecture and interior spaces",
  },
  suite: {
    id: "suite",
    label: "Hero Return — Nestovilla ECR",
    desktopMp4: "/images/sec-deskstop.mp4",
    mobileMp4: "/images/sec-mobile.mp4",
    poster:
      "/images/drive-download-20261204T090424Z-1-001/resort-img (61).JPG",
    alt: "Nestovilla private sanctuary return scene",
  },
};
