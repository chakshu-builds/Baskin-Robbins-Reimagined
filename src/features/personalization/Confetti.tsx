"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ConfettiProps {
  triggerKey: string;
  accentColor: string;
}

const CONFETTI_PIECES = [
  { x: -130, y: -90, r: -35, c: "#FF087A", w: 12, h: 6 },
  { x: -95, y: -135, r: 42, c: "#39A7FF", w: 10, h: 10 },
  { x: -45, y: -155, r: -20, c: "#FFD36A", w: 14, h: 6 },
  { x: 35, y: -160, r: 28, c: "#FF087A", w: 11, h: 11 },
  { x: 95, y: -130, r: -48, c: "#92F1C7", w: 13, h: 6 },
  { x: 135, y: -85, r: 30, c: "#FFD36A", w: 10, h: 10 },
  { x: -115, y: -45, r: 60, c: "#DCCCF5", w: 10, h: 6 },
  { x: 120, y: -40, r: -55, c: "#39A7FF", w: 12, h: 6 },
];

/**
 * Short celebratory confetti burst on Flavour Reveal.
 * Automatically disabled under prefers-reduced-motion.
 */
export function Confetti({ triggerKey, accentColor }: ConfettiProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || prefersReduced) return;

    const pieces = el.querySelectorAll<HTMLElement>("[data-confetti]");
    const tl = gsap.timeline();

    tl.fromTo(
      pieces,
      { x: 0, y: 0, scale: 0.2, opacity: 1, rotation: 0 },
      {
        x: (i) => CONFETTI_PIECES[i]?.x ?? 0,
        y: (i) => CONFETTI_PIECES[i]?.y ?? -100,
        rotation: (i) => CONFETTI_PIECES[i]?.r ?? 20,
        scale: 1,
        duration: 0.65,
        stagger: 0.025,
        ease: "power3.out",
      }
    ).to(
      pieces,
      {
        y: "+=45",
        opacity: 0,
        duration: 0.55,
        ease: "power2.in",
      },
      0.5
    );

    return () => {
      tl.kill();
    };
  }, [triggerKey, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 left-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
    >
      {CONFETTI_PIECES.map((p, idx) => (
        <span
          key={idx}
          data-confetti
          className="absolute block rounded-full"
          style={{
            width: `${p.w}px`,
            height: `${p.h}px`,
            backgroundColor: idx === 0 ? accentColor : p.c,
          }}
        />
      ))}
    </div>
  );
}
