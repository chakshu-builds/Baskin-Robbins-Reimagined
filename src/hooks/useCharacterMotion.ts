"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { type MoodId } from "@/data/mood-matches";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface UseCharacterMotionOptions {
  moodId: MoodId;
  rootRef: React.RefObject<HTMLDivElement | null>;
  eyeGroupRef: React.RefObject<SVGGElement | null>;
  pupilGroupRef: React.RefObject<SVGGElement | null>;
  isInView: boolean;
  index?: number;
  glanceRight?: boolean;
  disableFloat?: boolean;
}

/**
 * Drives idle floating (3-5px), staggered blinking (3-7s), and direct-DOM
 * cursor pupil tracking (3-5px max) without triggering React re-renders.
 */
export function useCharacterMotion({
  moodId,
  rootRef,
  eyeGroupRef,
  pupilGroupRef,
  isInView,
  index = 0,
  glanceRight = false,
  disableFloat = false,
}: UseCharacterMotionOptions) {
  const prefersReduced = useReducedMotion();
  const pointerPosRef = useRef({ x: 0, y: 0 });

  // Idle floating & staggered blinking (paused when offscreen or reduced-motion)
  useEffect(() => {
    const root = rootRef.current;
    const eyes = eyeGroupRef.current;
    if (!root || prefersReduced || !isInView) return;

    const floatPeriod = 3.2 + (index % 4) * 0.55;
    const floatAmp = moodId === "stressed" ? 2.5 : 4.2;

    const floatTween = disableFloat
      ? null
      : gsap.to(root, {
          y: -floatAmp,
          rotation: moodId === "romantic" ? 2.2 : moodId === "adventurous" ? -1.8 : 0.8,
          duration: floatPeriod,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.25,
        });

    let blinkTimer: number | null = null;
    const scheduleBlink = () => {
      if (!eyes || moodId === "chill") return;
      const interval = 3200 + ((index * 970 + Math.random() * 2400) % 3800);
      blinkTimer = window.setTimeout(() => {
        gsap.to(eyes, {
          scaleY: 0.12,
          transformOrigin: "50% 50%",
          duration: 0.08,
          yoyo: true,
          repeat: 1,
          ease: "power2.inOut",
          onComplete: scheduleBlink,
        });
      }, interval);
    };

    scheduleBlink();

    return () => {
      floatTween?.kill();
      gsap.set(root, { clearProps: "transform" });
      if (blinkTimer !== null) window.clearTimeout(blinkTimer);
    };
  }, [moodId, rootRef, eyeGroupRef, isInView, index, prefersReduced, disableFloat]);

  // Direct-DOM pupil tracking (no React state updates per pointer move)
  useEffect(() => {
    const pupils = pupilGroupRef.current;
    if (!pupils || prefersReduced || !isInView) return;

    if (glanceRight) {
      gsap.to(pupils, {
        x: 3.5,
        y: 0.5,
        duration: 0.35,
        ease: "power2.out",
      });
      return;
    }

    const onPointerMove = (e: PointerEvent) => {
      const root = rootRef.current;
      if (!root) return;
      const rect = root.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 280));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 280));
      pointerPosRef.current = { x: dx * 3.8, y: dy * 3.2 };

      gsap.to(pupils, {
        x: pointerPosRef.current.x,
        y: pointerPosRef.current.y,
        duration: 0.28,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [pupilGroupRef, rootRef, isInView, prefersReduced, glanceRight]);
}
