import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Static export + basePath gotcha: next/image does NOT automatically
 * prepend `basePath` to a local `src` (only next/link does that for
 * hrefs). Without this, every image 404s once deployed under
 * /restoran-more-v3/ on GitHub Pages while working fine in dev. Mirrors the
 * basePath logic in next.config.ts exactly.
 */
export const BASE_PATH =
  process.env.NODE_ENV === "production" ? "/restoran-more-v3" : "";

export function assetPath(path: string) {
  return `${BASE_PATH}${path}`;
}

/** Ribbon index used by the nav and section anchors. */
export const RIBBONS = [
  { id: "r-hero", num: "01", title: "Početna" },
  { id: "r-intro", num: "02", title: "Riva" },
  { id: "r-menu", num: "04", title: "Jelovnik" },
  { id: "r-trust", num: "06", title: "Recenzije" },
  { id: "r-contact", num: "08", title: "Kontakt" },
] as const;
