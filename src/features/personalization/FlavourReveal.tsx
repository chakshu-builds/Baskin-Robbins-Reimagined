"use client";

import { useRef } from "react";
import { ArrowRight, Pencil, RotateCcw } from "lucide-react";
import { type MoodMatch } from "@/data/mood-matches";
import { scrollToSection } from "@/data/navigation";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { GSAP_EASES } from "@/lib/motion-config";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ScoopCharacter } from "@/features/personalization/ScoopCharacter";
import { BrandedCup } from "@/features/personalization/BrandedCup";
import { Confetti } from "@/features/personalization/Confetti";
import { PersonalisedCard } from "@/features/personalization/PersonalisedCard";
import { ShareActions } from "@/features/personalization/ShareActions";

interface FlavourRevealProps {
  mood: MoodMatch;
  visitorName: string;
  isInView: boolean;
  onEditName: () => void;
  onTryAgain: () => void;
}

/**
 * Stage 3 — Flavour Match Result.
 * Left: Personalized greeting, flavour headline & actions.
 * Center: Expressive character nestled behind the front rim of the reusable BR cup.
 * Right: Collectible 4:5 share card preview + Download & Web Share actions.
 */
export function FlavourReveal({
  mood,
  visitorName,
  isInView,
  onEditName,
  onTryAgain,
}: FlavourRevealProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const leftRef = useRef<HTMLDivElement | null>(null);
  const heroGroupRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const scoopRef = useRef<HTMLDivElement | null>(null);
  const cupRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const underlineRef = useRef<SVGPathElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  const prefersReduced = useReducedMotion();
  const cleanName = visitorName.trim() || "Friend";

  // Coordinated 1.2-1.5s reveal choreography
  useIsomorphicLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el || prefersReduced) {
      headingRef.current?.focus({ preventScroll: true });
      return;
    }

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { clearProps: "transform,opacity" } });

      if (cupRef.current) {
        tl.fromTo(
          cupRef.current,
          { y: 38, scale: 0.9, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.6, ease: GSAP_EASES.primaryOut },
          0.1
        );
      }

      if (scoopRef.current) {
        tl.fromTo(
          scoopRef.current,
          { y: -42, scale: 1.08, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.72,
            ease: "bounce.out",
          },
          0.24
        );
      }

      if (leftRef.current) {
        tl.fromTo(
          leftRef.current,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, ease: GSAP_EASES.primaryOut },
          0.35
        );
      }

      if (cardRef.current) {
        tl.fromTo(
          cardRef.current,
          { y: 28, scale: 0.95, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.68, ease: GSAP_EASES.primaryOut },
          0.48
        );
      }

      if (underlineRef.current) {
        const len = underlineRef.current.getTotalLength();
        gsap.set(underlineRef.current, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
        tl.to(
          underlineRef.current,
          { strokeDashoffset: 0, duration: 0.5, ease: GSAP_EASES.primaryOut },
          0.62
        );
      }

      // Gentle unified character + cup floating & dynamic shadow
      if (heroGroupRef.current && isInView) {
        gsap.to(heroGroupRef.current, {
          y: -7,
          duration: 3.1,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 0.9,
        });
      }
      if (shadowRef.current && isInView) {
        gsap.to(shadowRef.current, {
          scaleX: 0.9,
          opacity: 0.22,
          duration: 3.1,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 0.9,
        });
      }

      // Playful arm movement & decorative marks float
      const armsEl = el.querySelector<SVGGElement>("[data-char-arms]");
      if (armsEl && isInView) {
        gsap.to(armsEl, {
          rotation: mood.id === "stressed" ? 2.5 : 4.5,
          y: -2,
          duration: mood.id === "stressed" ? 0.55 : 1.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
      const decorEl = el.querySelector<SVGSVGElement>("[data-char-decor]");
      if (decorEl && isInView) {
        gsap.to(decorEl, {
          y: -5,
          scale: 1.04,
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    }, el);

    const focusTimer = window.setTimeout(() => {
      headingRef.current?.focus({ preventScroll: true });
    }, 150);

    return () => {
      window.clearTimeout(focusTimer);
      ctx.revert();
    };
  }, [mood.id, prefersReduced]);

  const handleExploreFlavour = () => {
    window.dispatchEvent(
      new CustomEvent("br:select-flavour", {
        detail: { slug: mood.flavourSlug },
      })
    );
    scrollToSection("#signature-flavours");
  };

  return (
    <div
      ref={wrapRef}
      className="relative grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[33fr_36fr_31fr] lg:gap-6"
    >
      {/* Left: Personalized Greeting, Headline & Actions */}
      <div ref={leftRef} className="order-2 text-center lg:order-1 lg:text-left">
        <div className="inline-flex items-center gap-3 font-sans text-[12px] font-semibold uppercase tracking-[0.2em] text-[#071638] sm:text-[13px]">
          <span
            aria-hidden="true"
            className="inline-block h-[2px] w-7 rounded-full"
            style={{ backgroundColor: mood.accentColor }}
          />
          <span>YOUR FLAVOUR MATCH</span>
        </div>

        <p className="mt-4 font-display text-[clamp(22px,2.2vw,30px)] font-bold text-[#071638]">
          Hey, {cleanName}!
        </p>

        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mt-1 font-hero text-[clamp(44px,5.2vw,76px)] font-normal leading-[0.9] tracking-[-0.02em] text-[#071638] outline-none focus:outline-none focus-visible:outline-none"
        >
          <span
            className="relative inline-block pb-2.5 font-script text-[1.12em] font-bold"
            style={{ color: mood.accentColor }}
          >
            {mood.flavourAccent}
            <svg
              aria-hidden="true"
              viewBox="0 0 220 20"
              fill="none"
              preserveAspectRatio="none"
              className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-full"
            >
              <path
                ref={underlineRef}
                d={mood.underlinePath}
                stroke={mood.accentColor}
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h2>

        <p className="mx-auto mt-4 max-w-[36ch] font-sans text-[17px] font-medium leading-[1.48] text-[#071638]/85 lg:mx-0">
          {mood.personalityMessage}
        </p>

        {/* Actions */}
        <div className="mt-7 flex flex-col items-center gap-4 lg:items-start">
          <button
            type="button"
            onClick={handleExploreFlavour}
            className="group inline-flex min-h-[54px] min-w-[238px] cursor-pointer items-center justify-center gap-3 rounded-full bg-[#071638] px-8 font-sans text-[17px] font-bold text-white transition-[transform,background-color] duration-300 ease-out hover:scale-[1.025] hover:bg-[#142758] active:scale-[0.97]"
          >
            <span>Explore flavour</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={2.5}
              aria-hidden="true"
            />
          </button>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onTryAgain}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 font-sans text-sm font-bold text-[#071638] transition-colors hover:text-[#FF087A]"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={2.3} aria-hidden="true" />
              <span>Try again</span>
            </button>

            <button
              type="button"
              onClick={onEditName}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 font-sans text-sm font-bold text-[#071638] transition-colors hover:text-[#FF087A]"
            >
              <Pencil className="h-3.5 w-3.5" strokeWidth={2.3} aria-hidden="true" />
              <span>Edit name</span>
            </button>
          </div>
        </div>
      </div>

      {/* Center: Expressive Character Nestled Inside Branded Cup */}
      <div className="relative order-1 flex flex-col items-center lg:order-2">
        <Confetti triggerKey={`${mood.id}-${cleanName}`} accentColor={mood.accentColor} />

        <div
          ref={heroGroupRef}
          className="relative flex w-[250px] flex-col items-center will-change-transform sm:w-[290px] lg:w-[320px]"
        >
          {/* Character seated snugly inside the cup (bottom 18-20% hidden behind front rim) */}
          <div ref={scoopRef} className="relative z-10 w-[86%] translate-y-[32%]">
            <ScoopCharacter mood={mood} isInView={isInView} selected inCup />
          </div>

          {/* Independent Branded Paper Cup overlapping bottom of scoop */}
          <div ref={cupRef} className="relative z-20 w-[88%]">
            <BrandedCup />
          </div>
        </div>

        {/* Dynamic Soft Contact Shadow */}
        <div
          ref={shadowRef}
          aria-hidden="true"
          className="mt-1 h-5 w-[180px] rounded-full blur-md will-change-transform sm:w-[210px] lg:w-[230px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(7,22,56,0.3) 0%, rgba(7,22,56,0) 75%)",
          }}
        />
      </div>

      {/* Right: Collectible Share Card + Download & Share */}
      <div ref={cardRef} className="order-3 flex flex-col items-center">
        <PersonalisedCard mood={mood} visitorName={cleanName} />
        <ShareActions mood={mood} visitorName={cleanName} />
      </div>
    </div>
  );
}
