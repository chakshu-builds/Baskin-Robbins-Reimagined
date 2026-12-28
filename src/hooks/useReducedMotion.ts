"use client";

import { useMediaQuery } from "@/hooks/useMediaQuery";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/**
 * Subscribes to the user's `prefers-reduced-motion` media query.
 * Defaults to `false` on SSR and updates safely on the client.
 */
export function useReducedMotion(): boolean {
  return useMediaQuery(REDUCED_MOTION_QUERY);
}
