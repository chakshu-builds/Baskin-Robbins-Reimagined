"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "@/lib/gsap";
import { setLenisInstance } from "@/lib/lenis";
import { LENIS_CONFIG } from "@/lib/motion-config";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
 * Integrates Lenis smooth scrolling with GSAP's ticker in a single
 * requestAnimationFrame loop. Automatically disables smooth wheel
 * interpolation when `prefers-reduced-motion: reduce` is active.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    ensureGsapRegistered();

    if (prefersReducedMotion) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      autoRaf: false,
      lerp: LENIS_CONFIG.lerp,
      smoothWheel: LENIS_CONFIG.smoothWheel,
      syncTouch: false,
      wheelMultiplier: LENIS_CONFIG.wheelMultiplier,
      touchMultiplier: LENIS_CONFIG.touchMultiplier,
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(500, 33);

    const handleVisibility = () => {
      if (!document.hidden) {
        lenis.resize();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    let active = true;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!active) return;
        lenis.resize();
        ScrollTrigger.refresh();
      });
    }

    return () => {
      active = false;
      document.removeEventListener("visibilitychange", handleVisibility);
      gsap.ticker.remove(tick);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
      setLenisInstance(null);
    };
  }, [prefersReducedMotion]);

  return <>{children}</>;
}
