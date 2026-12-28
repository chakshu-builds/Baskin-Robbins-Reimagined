"use client";

import { useRef } from "react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { GSAP_EASES, MOTION_TIMINGS } from "@/lib/motion-config";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SplitTextRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  stagger?: number;
  triggerOnScroll?: boolean;
}

/**
 * Masked word-by-word GSAP reveal. Splits text into overflow-hidden word masks
 * without external paid plugins and cleans up GSAP context on unmount.
 */
export function SplitTextReveal({
  text,
  as: Tag = "p",
  className = "",
  delay = 0,
  stagger = 0.055,
  triggerOnScroll = true,
}: SplitTextRevealProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const words = text.split(" ");

  useIsomorphicLayoutEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReduced) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll<HTMLElement>("[data-split-word]");
      if (!targets.length) return;

      gsap.fromTo(
        targets,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: MOTION_TIMINGS.textReveal,
          delay,
          stagger,
          ease: GSAP_EASES.dramaticOut,
          clearProps: "transform,opacity",
          scrollTrigger: triggerOnScroll
            ? {
                trigger: el,
                start: "top 86%",
                once: true,
              }
            : undefined,
        }
      );
    }, el);

    return () => ctx.revert();
  }, [text, delay, stagger, triggerOnScroll, prefersReduced]);

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      className={className}
      aria-label={text}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <span
            data-split-word
            className="inline-block will-change-transform"
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
