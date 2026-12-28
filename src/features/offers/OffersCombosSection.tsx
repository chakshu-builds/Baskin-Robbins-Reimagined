"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { COMBO_BY_ID, type ComboId, type ComboPairing } from "@/data/combos";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { GSAP_EASES } from "@/lib/motion-config";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSavedCombos } from "@/hooks/useSavedCombos";
import { ComboDialog } from "@/features/offers/ComboDialog";

/**
 * Section 06 — Offers & Combos ("Better together.").
 * Warm vanilla editorial bento showcasing three concept pairings
 * with scoped GSAP scroll reveal and accessible native <dialog> details.
 */
export function OffersCombosSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const underlineRef = useRef<SVGPathElement | null>(null);
  const triggerRefs = useRef<Partial<Record<ComboId, HTMLButtonElement | null>>>(
    {}
  );

  const [activeCombo, setActiveCombo] = useState<ComboPairing | null>(null);
  const { isSaved, toggleSave } = useSavedCombos();
  const prefersReduced = useReducedMotion();

  const sundaeDates = COMBO_BY_ID.get("sundae-dates")!;
  const familyNight = COMBO_BY_ID.get("family-night")!;
  const shakeBreak = COMBO_BY_ID.get("shake-break")!;

  useIsomorphicLayoutEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReduced) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const headings = el.querySelectorAll<HTMLElement>("[data-offers-reveal]");
      const cards = el.querySelectorAll<HTMLElement>("[data-offers-card]");
      const underline = underlineRef.current;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 78%",
          once: true,
        },
      });

      tl.fromTo(
        headings,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: GSAP_EASES.primaryOut,
          clearProps: "transform,opacity",
        },
        0
      );

      if (underline) {
        const len = underline.getTotalLength();
        gsap.set(underline, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(
          underline,
          {
            strokeDashoffset: 0,
            duration: 0.45,
            ease: GSAP_EASES.primaryOut,
          },
          0.18
        );
      }

      tl.fromTo(
        cards,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.09,
          ease: GSAP_EASES.primaryOut,
          clearProps: "transform,opacity",
        },
        0.16
      );
    }, el);

    return () => ctx.revert();
  }, [prefersReduced]);

  const handleOpenCombo = (combo: ComboPairing) => {
    setActiveCombo(combo);
  };

  const handleCloseDialog = () => {
    const closedId = activeCombo?.id;
    setActiveCombo(null);
    if (closedId) {
      window.requestAnimationFrame(() => {
        triggerRefs.current[closedId]?.focus({ preventScroll: true });
      });
    }
  };

  return (
    <section
      id="offers-combos"
      ref={sectionRef}
      aria-labelledby="offers-combos-heading"
      className="relative isolate w-full overflow-x-clip bg-[#FFF5E7] text-[#071638]"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 pt-16 pb-10 sm:px-[4vw] sm:pt-20 sm:pb-12 lg:px-10 lg:pt-24 lg:pb-14">
        {/* Section Header */}
        <div className="text-center">
          <div
            data-offers-reveal
            className="inline-flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.22em] text-[#071638] sm:text-[13px]"
          >
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-8 rounded-full bg-[#FF087A]"
            />
            <span>OFFERS &amp; COMBOS</span>
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-8 rounded-full bg-[#FF087A]"
            />
          </div>

          <h2
            id="offers-combos-heading"
            data-offers-reveal
            className="mt-3 font-hero text-[clamp(44px,6vw,84px)] font-normal leading-[0.98] tracking-[-0.02em] text-[#071638]"
          >
            <span>Better </span>
            <span className="relative inline-block pb-3 font-script text-[1.12em] font-bold text-[#FF087A]">
              together.
              <svg
                aria-hidden="true"
                viewBox="0 0 240 22"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute bottom-0 left-[2%] h-3.5 w-[96%]"
              >
                <path
                  ref={underlineRef}
                  d="M6 16C68 8 158 5 232 11"
                  stroke="#FF087A"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
        </div>

        {/* Asymmetric 58:42 Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:mt-12 lg:min-h-[550px] lg:grid-cols-[58fr_42fr] lg:grid-rows-2 lg:gap-4">
          {/* === CARD 1: SUNDAE DATES (Blush Pink) === */}
          <article
            data-offers-card
            className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] md:col-span-2 lg:col-span-1 lg:row-span-2 lg:rounded-[30px]"
            style={{
              background:
                "linear-gradient(155deg, #FFEBF3 0%, #FFD2E5 68%, #FFC5DD 100%)",
            }}
          >
            {/* Lower Pink Wave */}
            <svg
              aria-hidden="true"
              viewBox="0 0 800 180"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[120px] w-full sm:h-[145px]"
            >
              <path
                d="M0 78C165 24 315 110 500 72C645 42 735 28 800 44V180H0V78Z"
                fill="#FFB6D5"
                fillOpacity="0.62"
              />
            </svg>

            {/* Saved Pill */}
            {isSaved(sundaeDates.id) && (
              <span className="absolute top-5 right-5 z-30 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 font-sans text-xs font-bold text-[#FF087A] shadow-sm">
                <Check className="h-3.5 w-3.5" strokeWidth={2.8} aria-hidden="true" />
                Saved
              </span>
            )}

            {/* Text Content */}
            <div className="relative z-20 flex flex-col items-start px-6 pt-7 sm:max-w-[46%] sm:px-9 sm:py-10 lg:my-auto lg:pl-11 lg:pr-2">
              <h3 className="font-hero text-[clamp(38px,4.5vw,58px)] font-normal leading-[0.94] tracking-[-0.02em] text-[#071638]">
                <span className="block">{sundaeDates.titleLines[0]}</span>
                <span className="block">{sundaeDates.titleLines[1]}</span>
              </h3>

              {sundaeDates.copy && (
                <p className="mt-3.5 max-w-[260px] font-sans text-[15px] font-medium leading-snug text-[#071638]/85 sm:text-[17px]">
                  {sundaeDates.copy}
                </p>
              )}

              <button
                ref={(el) => {
                  triggerRefs.current[sundaeDates.id] = el;
                }}
                type="button"
                aria-label={sundaeDates.ctaAriaLabel}
                onClick={() => handleOpenCombo(sundaeDates)}
                className="mt-6 inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-full bg-[#071638] px-7 font-sans text-[15px] font-bold text-white shadow-[0_10px_22px_rgba(7,22,56,0.18)] transition-[transform,background-color] duration-300 ease-out hover:scale-[1.03] hover:bg-[#142758] focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-3 active:scale-[0.97] sm:text-[16px]"
              >
                <span>{sundaeDates.cta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-focus-within:translate-x-1"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Artwork Stage */}
            <div className="relative z-10 mt-1 h-[330px] w-full sm:pointer-events-none sm:absolute sm:inset-y-0 sm:right-0 sm:mt-0 sm:h-full sm:w-[62%]">
              {/* Sketch Heart & Rays */}
              <svg
                aria-hidden="true"
                viewBox="0 0 180 90"
                fill="none"
                className="pointer-events-none absolute top-[2%] right-[12%] z-20 h-[62px] w-[136px] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-105 group-focus-within:-translate-y-1.5 sm:top-[6%] sm:right-[10%] sm:h-[76px] sm:w-[162px]"
              >
                {/* Left rays */}
                <path d="M18 32L4 22" stroke="#FF087A" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M24 22L16 8" stroke="#FF087A" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M32 42L14 44" stroke="#FF087A" strokeWidth="3.5" strokeLinecap="round" />
                {/* Heart */}
                <path
                  d="M90 30C90 19 104 16 108 26C112 16 126 19 126 30C126 42 108 55 108 55C108 55 90 42 90 30Z"
                  stroke="#FF087A"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                {/* Right rays */}
                <path d="M142 22L154 12" stroke="#FF087A" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M146 34L162 34" stroke="#FF087A" strokeWidth="3.5" strokeLinecap="round" />
              </svg>

              {/* CSS Cylindrical Pink Plinth under Rear Sundae */}
              <div
                aria-hidden="true"
                className="absolute right-[36%] bottom-[10%] z-0 h-[54px] w-[142px] sm:right-[30%] sm:bottom-[10%] sm:h-[66px] sm:w-[180px]"
              >
                <div
                  className="absolute -bottom-2 left-[8%] h-5 w-[84%] rounded-full blur-sm"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(164,58,108,0.45) 0%, rgba(164,58,108,0) 75%)",
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 h-[24px] rounded-[50%] bg-[#DF6EA0]" />
                <div
                  className="absolute inset-x-0 top-[11px] bottom-[12px]"
                  style={{
                    background:
                      "linear-gradient(90deg, #E275A5 0%, #F7A5C8 46%, #DD6B9E 100%)",
                  }}
                />
                <div className="absolute inset-x-0 top-0 h-[24px] rounded-[50%] bg-[#FFC4DE] shadow-[inset_0_-2px_6px_rgba(210,85,140,0.28)]" />
              </div>

              {/* Rear Chocolate Sundae */}
              <div className="absolute right-[32%] bottom-[18%] z-10 w-[48%] max-w-[250px] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:-rotate-2 group-focus-within:-translate-y-1.5 group-focus-within:-rotate-2 sm:right-[28%] sm:bottom-[18%] sm:w-[53%] sm:max-w-[288px]">
                <div
                  aria-hidden="true"
                  className="absolute right-[16%] bottom-[3%] left-[16%] h-4 rounded-full blur-[3px]"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(7,22,56,0.28) 0%, rgba(7,22,56,0) 75%)",
                  }}
                />
                <Image
                  src={sundaeDates.items[0].src}
                  alt={sundaeDates.items[0].name}
                  width={sundaeDates.items[0].width}
                  height={sundaeDates.items[0].height}
                  sizes="(max-width: 640px) 48vw, (max-width: 1024px) 34vw, 288px"
                  className="relative h-auto w-full object-contain drop-shadow-[0_12px_18px_rgba(7,22,56,0.16)]"
                />
              </div>

              {/* Front Strawberry Sundae */}
              <div className="absolute right-[3%] bottom-[3%] z-20 w-[51%] max-w-[270px] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:rotate-2 group-focus-within:-translate-y-1.5 group-focus-within:rotate-2 sm:right-[2%] sm:bottom-[3%] sm:w-[56%] sm:max-w-[310px]">
                <div
                  aria-hidden="true"
                  className="absolute right-[14%] bottom-[2%] left-[14%] h-4 rounded-full blur-sm"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(7,22,56,0.34) 0%, rgba(7,22,56,0) 75%)",
                  }}
                />
                <Image
                  src={sundaeDates.items[1].src}
                  alt={sundaeDates.items[1].name}
                  width={sundaeDates.items[1].width}
                  height={sundaeDates.items[1].height}
                  sizes="(max-width: 640px) 51vw, (max-width: 1024px) 36vw, 310px"
                  className="relative h-auto w-full object-contain drop-shadow-[0_16px_22px_rgba(7,22,56,0.18)]"
                />
              </div>

              {/* Ingredient Accents */}
              <div className="pointer-events-none absolute right-[58%] bottom-[4%] z-20 w-[52px] transition-transform duration-500 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1 sm:w-[64px]">
                <Image
                  src={sundaeDates.accents[0].src}
                  alt=""
                  width={sundaeDates.accents[0].width}
                  height={sundaeDates.accents[0].height}
                  sizes="64px"
                  className="h-auto w-full object-contain drop-shadow-[0_6px_10px_rgba(7,22,56,0.2)]"
                />
              </div>
              <div className="pointer-events-none absolute right-[41%] bottom-[2%] z-30 w-[48px] transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 sm:w-[60px]">
                <Image
                  src={sundaeDates.accents[1].src}
                  alt=""
                  width={sundaeDates.accents[1].width}
                  height={sundaeDates.accents[1].height}
                  sizes="60px"
                  className="h-auto w-full object-contain drop-shadow-[0_6px_10px_rgba(7,22,56,0.18)]"
                />
              </div>
            </div>
          </article>

          {/* === CARD 2: FAMILY NIGHT (Pale Mint) === */}
          <article
            data-offers-card
            className="group relative flex min-h-[218px] items-center justify-between overflow-hidden rounded-[28px] px-6 py-6 sm:min-h-[250px] sm:px-8 lg:min-h-[266px] lg:rounded-[30px]"
            style={{
              background:
                "linear-gradient(145deg, #ECFAEE 0%, #D2F1D9 75%, #C5EAD0 100%)",
            }}
          >
            {isSaved(familyNight.id) && (
              <span className="absolute top-4 right-4 z-30 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 font-sans text-[11px] font-bold text-[#FF087A] shadow-sm">
                <Check className="h-3 w-3" strokeWidth={2.8} aria-hidden="true" />
                Saved
              </span>
            )}

            <div className="relative z-20 flex max-w-[44%] flex-col items-start">
              <h3 className="font-hero text-[clamp(30px,3vw,42px)] font-normal leading-[0.95] tracking-[-0.02em] text-[#071638]">
                <span className="block">{familyNight.titleLines[0]}</span>
                <span className="block">{familyNight.titleLines[1]}</span>
              </h3>

              <button
                ref={(el) => {
                  triggerRefs.current[familyNight.id] = el;
                }}
                type="button"
                aria-label={familyNight.ctaAriaLabel}
                onClick={() => handleOpenCombo(familyNight)}
                className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap border-b-2 border-[#071638] pb-0.5 font-sans text-[15px] font-bold text-[#071638] transition-colors hover:border-[#FF087A] hover:text-[#FF087A] focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-4 sm:text-[16px]"
              >
                <span>{familyNight.cta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-focus-within:translate-x-1"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Product Pair: Mint forward left, Mud behind right */}
            <div className="pointer-events-none relative z-10 h-[185px] w-[58%] sm:h-[210px]">
              {/* Rear Mud Cup */}
              <div className="absolute right-0 bottom-[14%] z-10 w-[56%] max-w-[162px] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:rotate-2 group-focus-within:-translate-y-1.5 group-focus-within:rotate-2">
                <div
                  aria-hidden="true"
                  className="absolute right-[14%] bottom-[3%] left-[14%] h-3 rounded-full blur-[3px]"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(7,22,56,0.28) 0%, rgba(7,22,56,0) 75%)",
                  }}
                />
                <Image
                  src={familyNight.items[1].src}
                  alt={familyNight.items[1].name}
                  width={familyNight.items[1].width}
                  height={familyNight.items[1].height}
                  sizes="(max-width: 640px) 32vw, 162px"
                  className="relative h-auto w-full object-contain drop-shadow-[0_10px_14px_rgba(7,22,56,0.16)]"
                />
              </div>

              {/* Front Mint Cup */}
              <div className="absolute left-[4%] bottom-[4%] z-20 w-[62%] max-w-[180px] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:-rotate-2 group-focus-within:-translate-y-1.5 group-focus-within:-rotate-2">
                <div
                  aria-hidden="true"
                  className="absolute right-[14%] bottom-[3%] left-[14%] h-3.5 rounded-full blur-[3px]"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(7,22,56,0.32) 0%, rgba(7,22,56,0) 75%)",
                  }}
                />
                <Image
                  src={familyNight.items[0].src}
                  alt={familyNight.items[0].name}
                  width={familyNight.items[0].width}
                  height={familyNight.items[0].height}
                  sizes="(max-width: 640px) 35vw, 180px"
                  className="relative h-auto w-full object-contain drop-shadow-[0_14px_18px_rgba(7,22,56,0.18)]"
                />
              </div>

              {/* Mint & Chocolate Accents */}
              <div className="absolute bottom-[3%] left-[-4%] z-30 w-[44px] transition-transform duration-500 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1 sm:w-[50px]">
                <Image
                  src={familyNight.accents[0].src}
                  alt=""
                  width={familyNight.accents[0].width}
                  height={familyNight.accents[0].height}
                  sizes="50px"
                  className="h-auto w-full object-contain drop-shadow-[0_6px_8px_rgba(7,22,56,0.18)]"
                />
              </div>
              <div className="absolute right-[2%] bottom-[2%] z-30 w-[46px] transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 sm:w-[54px]">
                <Image
                  src={familyNight.accents[1].src}
                  alt=""
                  width={familyNight.accents[1].width}
                  height={familyNight.accents[1].height}
                  sizes="54px"
                  className="h-auto w-full object-contain drop-shadow-[0_6px_10px_rgba(7,22,56,0.2)]"
                />
              </div>
            </div>
          </article>

          {/* === CARD 3: SHAKE BREAK (Butter Yellow) === */}
          <article
            data-offers-card
            className="group relative flex min-h-[218px] items-center justify-between overflow-hidden rounded-[28px] px-6 py-6 sm:min-h-[250px] sm:px-8 lg:min-h-[266px] lg:rounded-[30px]"
            style={{
              background:
                "linear-gradient(145deg, #FFF8DC 0%, #FFEEAD 75%, #FFE793 100%)",
            }}
          >
            {isSaved(shakeBreak.id) && (
              <span className="absolute top-4 right-4 z-30 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 font-sans text-[11px] font-bold text-[#FF087A] shadow-sm">
                <Check className="h-3 w-3" strokeWidth={2.8} aria-hidden="true" />
                Saved
              </span>
            )}

            <div className="relative z-20 flex max-w-[44%] flex-col items-start">
              <h3 className="font-hero text-[clamp(30px,3vw,42px)] font-normal leading-[0.95] tracking-[-0.02em] text-[#071638]">
                <span className="block">{shakeBreak.titleLines[0]}</span>
                <span className="block">{shakeBreak.titleLines[1]}</span>
              </h3>

              <button
                ref={(el) => {
                  triggerRefs.current[shakeBreak.id] = el;
                }}
                type="button"
                aria-label={shakeBreak.ctaAriaLabel}
                onClick={() => handleOpenCombo(shakeBreak)}
                className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap border-b-2 border-[#071638] pb-0.5 font-sans text-[15px] font-bold text-[#071638] transition-colors hover:border-[#FF087A] hover:text-[#FF087A] focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-4 sm:text-[16px]"
              >
                <span>{shakeBreak.cta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-focus-within:translate-x-1"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Product Pair: Mango Shake left, Strawberry Shake right (straws fully visible) */}
            <div className="pointer-events-none relative z-10 h-[196px] w-[58%] sm:h-[224px]">
              <div className="absolute right-[36%] bottom-0 z-10 w-[116px] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:-rotate-2 group-focus-within:-translate-y-1.5 group-focus-within:-rotate-2 sm:right-[38%] sm:w-[138px]">
                <div
                  aria-hidden="true"
                  className="absolute right-[18%] bottom-[1%] left-[18%] h-3 rounded-full blur-[3px]"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(7,22,56,0.28) 0%, rgba(7,22,56,0) 75%)",
                  }}
                />
                <Image
                  src={shakeBreak.items[0].src}
                  alt={shakeBreak.items[0].name}
                  width={shakeBreak.items[0].width}
                  height={shakeBreak.items[0].height}
                  sizes="(max-width: 640px) 116px, 138px"
                  className="relative h-auto w-full object-contain drop-shadow-[0_12px_16px_rgba(7,22,56,0.16)]"
                />
              </div>

              <div className="absolute right-[1%] bottom-0 z-10 w-[116px] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:rotate-2 group-focus-within:-translate-y-1.5 group-focus-within:rotate-2 sm:right-[2%] sm:w-[138px]">
                <div
                  aria-hidden="true"
                  className="absolute right-[18%] bottom-[1%] left-[18%] h-3 rounded-full blur-[3px]"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(7,22,56,0.28) 0%, rgba(7,22,56,0) 75%)",
                  }}
                />
                <Image
                  src={shakeBreak.items[1].src}
                  alt={shakeBreak.items[1].name}
                  width={shakeBreak.items[1].width}
                  height={shakeBreak.items[1].height}
                  sizes="(max-width: 640px) 116px, 138px"
                  className="relative h-auto w-full object-contain drop-shadow-[0_12px_16px_rgba(7,22,56,0.16)]"
                />
              </div>

              {/* Fruit Accents at Feet */}
              <div className="absolute bottom-[1%] left-[-4%] z-20 w-[44px] transition-transform duration-500 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1 sm:w-[50px]">
                <Image
                  src={shakeBreak.accents[0].src}
                  alt=""
                  width={shakeBreak.accents[0].width}
                  height={shakeBreak.accents[0].height}
                  sizes="50px"
                  className="h-auto w-full object-contain drop-shadow-[0_6px_8px_rgba(7,22,56,0.16)]"
                />
              </div>
              <div className="absolute right-[-2%] bottom-[1%] z-20 w-[42px] transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 sm:w-[48px]">
                <Image
                  src={shakeBreak.accents[1].src}
                  alt=""
                  width={shakeBreak.accents[1].width}
                  height={shakeBreak.accents[1].height}
                  sizes="48px"
                  className="h-auto w-full object-contain drop-shadow-[0_6px_8px_rgba(7,22,56,0.18)]"
                />
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Accessible Native Dialog */}
      <ComboDialog
        combo={activeCombo}
        isSaved={activeCombo ? isSaved(activeCombo.id) : false}
        onToggleSave={toggleSave}
        onClose={handleCloseDialog}
      />
    </section>
  );
}
