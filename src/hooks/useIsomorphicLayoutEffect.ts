"use client";

import { useEffect, useLayoutEffect } from "react";

/**
 * Uses `useLayoutEffect` in the browser and `useEffect` during SSR
 * to avoid React hydration warnings while keeping GSAP measurements synchronous.
 */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
