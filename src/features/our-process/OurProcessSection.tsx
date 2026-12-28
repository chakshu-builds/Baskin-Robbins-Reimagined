"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PROCESS_STEPS, STORY_PHOTO_BY_ID } from "@/data/gallery";
import { scrollToSection } from "@/data/navigation";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Section 08 — Our Process ("From scoop to smile.").
 * Pastel blush editorial section pairing fixed-aspect 1:1 photography
 * (500ms crossfade + subtle 1.04->1 zoom) with a connected vertical timeline.
 */
export function OurProcessSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  const activeIdx = hoveredIdx ?? selectedIdx;
  const progressPct =
    PROCESS_STEPS.length > 1
      ? (activeIdx / (PROCESS_STEPS.length - 1)) * 100
      : 0;

  // Preload all three process photographs on mount to prevent transition flicker
  useEffect(() => {
    PROCESS_STEPS.forEach((step) => {
      const photo = STORY_PHOTO_BY_ID.get(step.photo);
      if (photo) {
        const img = new window.Image();
        img.src = photo.src;
      }
    });
  }, []);

  const renderPhotoStage = () => (
    <div className="relative">
      {/* Subtle hand-drawn BR pink accent strokes near the active photograph */}
      <svg
        aria-hidden="true"
        viewBox="0 0 64 56"
        fill="none"
        className="pointer-events-none absolute -top-5 -right-4 z-20 h-11 w-12 text-[#FF087A] sm:-top-6 sm:-right-5 sm:h-12 sm:w-14"
      >
        <path
          d="M14 26L24 10"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M28 32L48 18"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M34 44L54 40"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Warm diffused shadow underneath */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 -bottom-4 h-9 rounded-full bg-[#D96B96]/25 blur-xl"
      />

      {/* Fixed-dimension 1:1 container with 28-32px corner radius */}
      <div className="relative aspect-square w-full overflow-hidden rounded-[30px] bg-[#FFE4EE] shadow-[0_24px_54px_rgba(92,28,56,0.16)]">
        {PROCESS_STEPS.map((step, idx) => {
          const photo = STORY_PHOTO_BY_ID.get(step.photo);
          if (!photo) return null;
          const isActive = activeIdx === idx;
          return (
            <div
              key={photo.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 will-change-[opacity,transform] ${
                prefersReduced
                  ? ""
                  : "transition-[opacity,transform] duration-500 ease-out"
              } ${
                isActive
                  ? "z-10 scale-100 opacity-100"
                  : "z-0 scale-[1.04] opacity-0"
              }`}
            >
              <Image
                src={photo.src}
                alt={isActive ? photo.alt : ""}
                fill
                unoptimized
                loading="eager"
                sizes="(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 520px"
                style={{ objectPosition: photo.objectPosition }}
                className="object-cover"
              />
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderTimeline = () => (
    <div className="relative">
      <ol
        onMouseLeave={() => setHoveredIdx(null)}
        className="relative space-y-4 sm:space-y-5"
      >
        {/* Vertical connecting track & animated pink progress fill */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-9 bottom-9 left-[35px] w-[2px] rounded-full bg-[#FF087A]/18 sm:left-[39px]"
        >
          <div
            style={{ height: `${progressPct}%` }}
            className={`w-full rounded-full bg-[#FF087A] ${
              prefersReduced
                ? ""
                : "transition-[height] duration-500 ease-out"
            }`}
          />
        </div>

        {PROCESS_STEPS.map((step, idx) => {
          const isActive = activeIdx === idx;
          const isSelected = selectedIdx === idx;
          return (
            <li
              key={step.photo}
              onMouseEnter={() => setHoveredIdx(idx)}
              className={`relative rounded-[22px] px-4 py-4 sm:px-5 sm:py-5 ${
                prefersReduced ? "" : "transition-colors duration-300"
              } ${
                isActive
                  ? "bg-[#FFF9F4]/80"
                  : "bg-transparent hover:bg-[#FFF9F4]/45"
              }`}
            >
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedIdx(idx)}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx(null)}
                className="flex w-full cursor-pointer items-start gap-4 text-left focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-4 sm:gap-5"
              >
                <span
                  aria-hidden="true"
                  className={`relative z-10 mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-sans text-sm font-bold ${
                    prefersReduced
                      ? ""
                      : "transition-[background-color,color,box-shadow] duration-300"
                  } ${
                    isActive
                      ? "bg-[#FF087A] text-white shadow-[0_6px_16px_rgba(255,8,122,0.28)]"
                      : "bg-[#FFD9E8] text-[#071638]"
                  }`}
                >
                  0{idx + 1}
                </span>

                <div className="min-w-0 flex-1">
                  <h3
                    className={`font-display text-[22px] font-bold leading-snug text-[#071638] sm:text-[25px] lg:text-[29px] ${
                      prefersReduced
                        ? ""
                        : "transition-[transform,color] duration-300 ease-out"
                    } ${
                      isActive ? "translate-x-[5px]" : "translate-x-0"
                    }`}
                  >
                    {step.title}
                  </h3>

                  <p className="mt-1.5 font-sans text-[15px] font-medium leading-relaxed text-[#071638]/80 sm:text-[16px]">
                    {step.copy}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="mt-8 pl-4 sm:pl-5">
        <button
          type="button"
          onClick={() => scrollToSection("#find-your-flavour")}
          className="group inline-flex min-h-[50px] cursor-pointer items-center gap-2.5 rounded-full bg-[#071638] px-7 font-sans text-[16px] font-bold text-white shadow-[0_10px_22px_rgba(7,22,56,0.16)] transition-[transform,background-color] duration-300 ease-out hover:scale-[1.025] hover:bg-[#142758] focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-3 active:scale-[0.97]"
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

  return (
    <section
      id="our-process"
      aria-labelledby="our-process-heading"
      className="relative isolate w-full overflow-x-clip bg-[#FFF1F6] text-[#071638]"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 pt-16 pb-14 sm:px-[4.5vw] sm:pt-20 sm:pb-16 lg:px-10 lg:pt-24 lg:pb-20">
        {/* Header */}
        <div className="text-center md:text-left">
          <div className="inline-flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.22em] text-[#071638] sm:text-[13px]">
            <span>OUR PROCESS</span>
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-8 rounded-full bg-[#FF087A]"
            />
          </div>

          <h2
            id="our-process-heading"
            className="mt-3 font-hero text-[clamp(38px,5.2vw,70px)] font-normal leading-[1] tracking-[-0.02em] text-[#071638]"
          >
            <span>From scoop to </span>
            <span className="font-script text-[1.14em] font-bold text-[#FF087A]">
              smile.
            </span>
          </h2>
        </div>

        {/* Desktop: 1:1 Photo Left + Connected Vertical Timeline Right */}
        <div className="mt-10 hidden grid-cols-12 items-center gap-10 md:grid lg:mt-12 lg:gap-14">
          <div className="col-span-6 lg:col-span-5">{renderPhotoStage()}</div>
          <div className="col-span-6 lg:col-span-7">{renderTimeline()}</div>
        </div>

        {/* Mobile: Photography First, Interactive Timeline Below */}
        <div className="mt-8 space-y-8 md:hidden">
          <div className="mx-auto max-w-[400px]">{renderPhotoStage()}</div>
          {renderTimeline()}
        </div>
      </div>
    </section>
  );
}
