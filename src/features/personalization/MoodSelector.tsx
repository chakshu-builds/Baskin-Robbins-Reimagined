"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Check } from "lucide-react";
import { MOOD_MATCHES, type MoodId } from "@/data/mood-matches";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { GSAP_EASES } from "@/lib/motion-config";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ScoopCharacter } from "@/features/personalization/ScoopCharacter";

interface MoodSelectorProps {
  selectedMoodId: MoodId | null;
  isInView: boolean;
  shouldFocusHeading?: boolean;
  onSelectMood: (id: MoodId) => void;
  onContinue: () => void;
}

/**
 * Stage 1 — Mood Selection.
 * Six expressive photographic ice cream characters in one horizontal desktop row
 * (2/3-col grid on mobile) with accessible radio-group semantics.
 */
export function MoodSelector({
  selectedMoodId,
  isInView,
  shouldFocusHeading = false,
  onSelectMood,
  onContinue,
}: MoodSelectorProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const underlineRef = useRef<SVGPathElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const prefersReduced = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReduced) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const headings = el.querySelectorAll<HTMLElement>("[data-mood-reveal]");
      const underline = underlineRef.current;

      gsap.fromTo(
        headings,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.06,
          ease: GSAP_EASES.primaryOut,
          clearProps: "transform,opacity",
        }
      );

      if (underline) {
        const len = underline.getTotalLength();
        gsap.set(underline, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(underline, {
          strokeDashoffset: 0,
          duration: 0.5,
          delay: 0.22,
          ease: GSAP_EASES.primaryOut,
        });
      }
    }, el);

    return () => ctx.revert();
  }, [prefersReduced]);

  useEffect(() => {
    if (!shouldFocusHeading) return;
    const t = window.setTimeout(() => {
      headingRef.current?.focus({ preventScroll: true });
    }, 80);
    return () => window.clearTimeout(t);
  }, [shouldFocusHeading]);

  // Brief squash-and-stretch bounce on selection
  useEffect(() => {
    if (!selectedMoodId || prefersReduced) return;
    const idx = MOOD_MATCHES.findIndex((m) => m.id === selectedMoodId);
    const node = cardRefs.current[idx];
    if (!node) return;

    gsap
      .timeline()
      .to(node, { scaleX: 1.08, scaleY: 0.92, duration: 0.12, ease: "power2.out" })
      .to(node, {
        scaleX: 1,
        scaleY: 1,
        duration: 0.42,
        ease: "elastic.out(1, 0.65)",
      });
  }, [selectedMoodId, prefersReduced]);

  const handleRadioKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = (idx + 1) % MOOD_MATCHES.length;
      onSelectMood(MOOD_MATCHES[next].id);
      cardRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (idx - 1 + MOOD_MATCHES.length) % MOOD_MATCHES.length;
      onSelectMood(MOOD_MATCHES[prev].id);
      cardRefs.current[prev]?.focus();
    }
  };

  return (
    <div ref={containerRef} className="w-full">
      {/* Header */}
      <div className="text-center">
        <div
          data-mood-reveal
          className="inline-flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.22em] text-[#071638] sm:text-[13px]"
        >
          <span
            aria-hidden="true"
            className="inline-block h-[2px] w-8 rounded-full bg-[#FF087A]"
          />
          <span>PICK YOUR MOOD</span>
          <span
            aria-hidden="true"
            className="inline-block h-[2px] w-8 rounded-full bg-[#FF087A]"
          />
        </div>

        <h2
          ref={headingRef}
          tabIndex={-1}
          data-mood-reveal
          className="mt-3 font-hero text-[clamp(38px,5.8vw,82px)] font-normal leading-[0.98] tracking-[-0.02em] text-[#071638] outline-none focus:outline-none focus-visible:outline-none"
        >
          <span>How are you </span>
          <span className="relative inline-block pb-2 font-script text-[1.12em] font-bold text-[#FF087A]">
            feeling?
            <svg
              aria-hidden="true"
              viewBox="0 0 220 20"
              fill="none"
              preserveAspectRatio="none"
              className="pointer-events-none absolute bottom-0 left-0 h-3 w-full"
            >
              <path
                ref={underlineRef}
                d="M4 14C62 5 148 4 216 11"
                stroke="#FF087A"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h2>
      </div>

      {/* 6 Expressive Characters Radio Group */}
      <div
        role="radiogroup"
        aria-label="Pick your mood"
        className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:mt-14 lg:grid-cols-6 lg:gap-x-5"
      >
        {MOOD_MATCHES.map((mood, idx) => {
          const isSelected = selectedMoodId === mood.id;
          return (
            <button
              key={mood.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectMood(mood.id)}
              onKeyDown={(e) => handleRadioKeyDown(e, idx)}
              className={`group relative flex cursor-pointer flex-col items-center px-2 pt-5 pb-2 transition-transform duration-300 ease-out focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-4 ${
                isSelected
                  ? "-translate-y-2 scale-[1.05]"
                  : "hover:-translate-y-3 hover:scale-[1.07]"
              }`}
            >
              {/* Hand-drawn Pink Circular Selection Outline & Checkmark */}
              <div className="relative w-full max-w-[162px] sm:max-w-[178px]">
                {isSelected && (
                  <>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 220 220"
                      fill="none"
                      className="pointer-events-none absolute -inset-[10%] h-[120%] w-[120%]"
                    >
                      <circle
                        cx="110"
                        cy="110"
                        r="102"
                        stroke="#FF087A"
                        strokeWidth="4"
                        strokeDasharray="620 24"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span
                      aria-hidden="true"
                      className="absolute -top-1 -right-1 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-[#FF087A] text-white shadow-md"
                    >
                      <Check className="h-4 w-4" strokeWidth={3} />
                    </span>
                  </>
                )}

                <ScoopCharacter
                  mood={mood}
                  index={idx}
                  isInView={isInView}
                  selected={isSelected}
                />
              </div>

              {/* Soft Contact Shadow */}
              <div
                aria-hidden="true"
                className={`mt-2 h-3.5 w-[56%] rounded-full blur-md transition-all duration-300 ${
                  isSelected
                    ? "scale-90 opacity-35"
                    : "opacity-30 group-hover:scale-85 group-hover:opacity-20"
                }`}
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(7,22,56,0.55) 0%, rgba(7,22,56,0) 75%)",
                }}
              />

              {/* Mood Label */}
              <span
                className={`mt-2.5 font-display text-[19px] font-bold tracking-tight transition-colors duration-250 sm:text-[22px] ${
                  isSelected
                    ? "text-[#FF087A]"
                    : "text-[#071638] group-hover:text-[#FF087A]"
                }`}
              >
                {mood.moodLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Primary CTA */}
      <div className="mt-10 flex justify-center lg:mt-12">
        <button
          type="button"
          onClick={onContinue}
          disabled={!selectedMoodId}
          className="group inline-flex min-h-[54px] min-w-[248px] cursor-pointer items-center justify-center gap-3 rounded-full bg-[#071638] px-8 font-sans text-[17px] font-bold text-white transition-[transform,background-color,opacity] duration-300 ease-out hover:scale-[1.025] hover:bg-[#142758] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span>Find my flavour</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            strokeWidth={2.5}
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
}
