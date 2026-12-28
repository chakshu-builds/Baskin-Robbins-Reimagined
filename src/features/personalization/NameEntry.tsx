"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { type MoodMatch } from "@/data/mood-matches";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { GSAP_EASES } from "@/lib/motion-config";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ScoopCharacter } from "@/features/personalization/ScoopCharacter";

interface NameEntryProps {
  mood: MoodMatch;
  initialName: string;
  isInView: boolean;
  onSubmitName: (cleanName: string) => void;
  onChangeMood: () => void;
}

/**
 * Stage 2 — Name Personalization.
 * Left: large selected ice cream character reacting to typing & validation.
 * Right: cream pill input (24 char limit, Unicode/spaces/apostrophes/hyphens).
 */
export function NameEntry({
  mood,
  initialName,
  isInView,
  onSubmitName,
  onChangeMood,
}: NameEntryProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const charWrapRef = useRef<HTMLDivElement | null>(null);
  const rightColRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const underlineRef = useRef<SVGPathElement | null>(null);

  const prefersReduced = useReducedMotion();

  const [nameInput, setNameInput] = useState(initialName);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isCelebrating, setIsCelebrating] = useState(false);

  // Coordinated Stage 1 -> Stage 2 entrance
  useIsomorphicLayoutEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReduced) {
      headingRef.current?.focus({ preventScroll: true });
      return;
    }

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      if (charWrapRef.current) {
        gsap.fromTo(
          charWrapRef.current,
          { x: 48, scale: 0.84, opacity: 0 },
          {
            x: 0,
            scale: 1,
            opacity: 1,
            duration: 0.78,
            ease: GSAP_EASES.primaryOut,
            clearProps: "transform,opacity",
          }
        );
      }

      if (rightColRef.current) {
        gsap.fromTo(
          rightColRef.current,
          { x: 36, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.72,
            delay: 0.08,
            ease: GSAP_EASES.primaryOut,
            clearProps: "transform,opacity",
          }
        );
      }

      if (underlineRef.current) {
        const len = underlineRef.current.getTotalLength();
        gsap.set(underlineRef.current, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
        gsap.to(underlineRef.current, {
          strokeDashoffset: 0,
          duration: 0.5,
          delay: 0.3,
          ease: GSAP_EASES.primaryOut,
        });
      }
    }, el);

    const focusTimer = window.setTimeout(() => {
      headingRef.current?.focus({ preventScroll: true });
    }, 120);

    return () => {
      window.clearTimeout(focusTimer);
      ctx.revert();
    };
  }, [prefersReduced]);

  // Subtle celebratory jump before transitioning to Stage 3
  useEffect(() => {
    if (!isCelebrating || prefersReduced || !charWrapRef.current) return;
    gsap.to(charWrapRef.current, {
      y: -14,
      scale: 1.05,
      duration: 0.25,
      yoyo: true,
      repeat: 1,
      ease: "power2.out",
    });
  }, [isCelebrating, prefersReduced]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) {
      setErrorMsg("Please enter your name so we can personalize your scoop.");
      inputRef.current?.focus();
      return;
    }
    setErrorMsg(null);
    setIsCelebrating(true);
    window.setTimeout(
      () => {
        onSubmitName(trimmed);
      },
      prefersReduced ? 0 : 260
    );
  };

  return (
    <div
      ref={containerRef}
      className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
    >
      {/* Left: Large Selected Ice Cream Character */}
      <div
        ref={charWrapRef}
        className="flex flex-col items-center lg:col-span-5"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-1.5 font-sans text-sm font-bold text-[#071638] shadow-sm">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FF087A] text-white">
            <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
          </span>
          <span>Mood: {mood.moodLabel}</span>
        </div>

        <div className="mt-14 w-[220px] sm:mt-16 sm:w-[270px] lg:w-[310px]">
          <ScoopCharacter
            mood={mood}
            isInView={isInView}
            selected
            glanceRight
            isTyping={nameInput.trim().length > 0}
            hasError={Boolean(errorMsg)}
          />
        </div>

        <div
          aria-hidden="true"
          className="mt-3 h-4 w-[180px] rounded-full blur-md opacity-35"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(7,22,56,0.55) 0%, rgba(7,22,56,0) 75%)",
          }}
        />
      </div>

      {/* Right: Name Entry Interface */}
      <div ref={rightColRef} className="lg:col-span-7">
        <div className="inline-flex items-center gap-3 font-sans text-[12px] font-semibold uppercase tracking-[0.2em] text-[#071638] sm:text-[13px]">
          <span
            aria-hidden="true"
            className="inline-block h-[2px] w-7 rounded-full bg-[#FF087A]"
          />
          <span>ONE LAST THING</span>
        </div>

        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mt-3 font-hero text-[clamp(38px,5.2vw,72px)] font-normal leading-[0.94] tracking-[-0.02em] text-[#071638] outline-none focus:outline-none focus-visible:outline-none"
        >
          <span className="block">What should</span>
          <span>we </span>
          <span className="relative inline-block pb-2 font-script text-[1.12em] font-bold text-[#FF087A]">
            call you?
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

        <form onSubmit={handleSubmit} noValidate className="mt-7 max-w-[460px]">
          <label
            htmlFor="personalization-name-input"
            className="block font-display text-[19px] font-bold text-[#071638]"
          >
            Your name
          </label>

          <input
            ref={inputRef}
            id="personalization-name-input"
            type="text"
            value={nameInput}
            maxLength={24}
            placeholder="Enter your name"
            autoComplete="given-name"
            aria-invalid={Boolean(errorMsg)}
            aria-describedby={errorMsg ? "name-entry-error" : undefined}
            onChange={(e) => {
              setNameInput(e.target.value);
              if (errorMsg) setErrorMsg(null);
            }}
            className={`mt-2.5 h-[56px] w-full rounded-full border-2 bg-[#FFF8EE] px-6 font-sans text-[18px] font-semibold text-[#071638] placeholder:font-normal placeholder:text-[#071638]/45 focus:outline-none ${
              errorMsg
                ? "border-[#FF087A] ring-4 ring-[#FF087A]/15"
                : "border-[#071638] focus:border-[#FF087A] focus:ring-4 focus:ring-[#FF087A]/15"
            }`}
          />

          <div className="mt-1.5 flex items-center justify-between text-xs font-medium text-[#071638]/60">
            <span>
              {errorMsg ? (
                <span
                  id="name-entry-error"
                  role="alert"
                  className="font-semibold text-[#FF087A]"
                >
                  {errorMsg}
                </span>
              ) : null}
            </span>
            <span className="tabular-nums">{nameInput.length}/24</span>
          </div>

          <div className="mt-6 flex flex-col items-start gap-4 sm:items-center sm:justify-start">
            <button
              type="submit"
              className="group inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#071638] px-8 font-sans text-[17px] font-bold text-white transition-[transform,background-color] duration-300 ease-out hover:scale-[1.02] hover:bg-[#142758] active:scale-[0.97]"
            >
              <span>Reveal my flavour</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={2.5}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onChangeMood}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 font-sans text-sm font-bold text-[#071638] transition-colors hover:text-[#FF087A]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2.3} aria-hidden="true" />
              <span>Change mood</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
