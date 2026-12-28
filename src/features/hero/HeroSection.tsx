"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HERO_CTA_CONFIG, scrollToSection } from "@/data/navigation";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { GSAP_EASES } from "@/lib/motion-config";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { HeroVideo } from "@/features/hero/HeroVideo";

let heroEntrancePlayed = false;

/**
 * Section 01 — Cinematic Hero.
 * Uses a single shared HeroVideo placed via CSS grid areas across breakpoints
 * (landscape frame on <1024px; full-bleed right-aligned stage on >=1024px).
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const coneFloatRef = useRef<HTMLDivElement | null>(null);
  const coneFloatTweenRef = useRef<gsap.core.Tween | null>(null);
  const prefersReduced = useReducedMotion();

  // One-time hero entrance animation (< 1.2s total)
  useIsomorphicLayoutEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReduced || heroEntrancePlayed) return;
    heroEntrancePlayed = true;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const nav = document.querySelector<HTMLElement>("[data-hero-nav]");
      const line1 = el.querySelector<HTMLElement>("[data-hero-line-1]");
      const line2 = el.querySelector<HTMLElement>("[data-hero-line-2]");
      const cone = el.querySelector<HTMLElement>("[data-hero-cone]");
      const product = el.querySelector<HTMLElement>("[data-hero-product]");
      const cta = el.querySelector<HTMLElement>("[data-hero-cta]");

      const tl = gsap.timeline({ defaults: { clearProps: "transform,opacity" } });

      if (nav) {
        tl.fromTo(
          nav,
          { y: -12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: GSAP_EASES.primaryOut },
          0
        );
      }

      if (line1) {
        tl.fromTo(
          line1,
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.55, ease: GSAP_EASES.dramaticOut },
          0.04
        );
      }

      if (line2) {
        tl.fromTo(
          line2,
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.55, ease: GSAP_EASES.dramaticOut },
          0.14
        );
      }

      if (cone) {
        tl.fromTo(
          cone,
          { scale: 0.96, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.45,
            ease: GSAP_EASES.primaryOut,
          },
          0.3
        );
      }

      if (product) {
        tl.fromTo(
          product,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, ease: GSAP_EASES.primaryOut },
          0.42
        );
      }

      if (cta) {
        tl.fromTo(
          cta,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, ease: GSAP_EASES.expoOut },
          0.55
        );
      }
    }, el);

    return () => ctx.revert();
  }, [prefersReduced]);

  // Continuous subtle floating on Pistachio Crunch cone only (paused when offscreen)
  useEffect(() => {
    const section = sectionRef.current;
    const floatNode = coneFloatRef.current;
    if (!section || !floatNode || prefersReduced) return;

    ensureGsapRegistered();

    const tween = gsap.fromTo(
      floatNode,
      { y: -4, rotation: -2 },
      {
        y: 4,
        rotation: 2,
        duration: 4.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        paused: true,
      }
    );
    coneFloatTweenRef.current = tween;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          tween.play();
        } else {
          tween.pause();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(section);

    return () => {
      observer.disconnect();
      tween.kill();
      coneFloatTweenRef.current = null;
    };
  }, [prefersReduced]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Baskin Robbins Cinematic Hero"
      className="relative isolate w-full overflow-x-clip bg-[var(--hero-deep-navy)] text-[var(--hero-cream)] lg:min-h-[100svh]"
    >
      {/* Unified Grid Stage: Single HeroVideo + Single Content Column */}
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 content-start gap-[18px] px-5 pt-[84px] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-[4.2vw] md:pt-[108px] lg:min-h-[100svh] lg:content-start lg:gap-0 lg:px-[4.2vw] lg:pt-[clamp(112px,19.5vh,184px)] lg:pb-10">
        {/* === SINGLE SHARED HERO VIDEO (Grid Row 2 on Mobile/Portrait, Full-Bleed Stage on Desktop) === */}
        <div className="relative row-start-2 aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-card)] bg-[var(--hero-midnight)] lg:pointer-events-none lg:absolute lg:inset-0 lg:row-auto lg:aspect-auto lg:rounded-none lg:bg-transparent">
          <div className="pointer-events-auto h-full w-full lg:ml-auto lg:w-[88%]">
            <HeroVideo sectionRef={sectionRef} />
          </div>

          {/* Mobile/Portrait Seamless Navy Edge Blending */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 lg:hidden"
            style={{
              background:
                "linear-gradient(0deg, #020D29 0%, rgba(2,13,41,0) 24%), linear-gradient(180deg, rgba(2,13,41,0.4) 0%, rgba(2,13,41,0) 20%)",
            }}
          />

          {/* Desktop Left & Right Soft Edge Blending */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden lg:block"
            style={{
              background:
                "linear-gradient(90deg, #020D29 0%, rgba(2,13,41,0.92) 12%, rgba(2,13,41,0) 28%, rgba(2,13,41,0) 93%, rgba(2,13,41,0.72) 100%)",
            }}
          />

          {/* Desktop Left-Side Readability Gradient (Clears Chef at 60%+) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden lg:block"
            style={{
              background:
                "linear-gradient(90deg, rgba(2,13,41,0.99) 0%, rgba(2,13,41,0.94) 17%, rgba(2,13,41,0.72) 29%, rgba(2,13,41,0.34) 41%, rgba(2,13,41,0) 57%)",
            }}
          />

          {/* Desktop Bottom Atmospheric Gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[30%] lg:block"
            style={{
              background:
                "linear-gradient(0deg, #020D29 0%, rgba(2,13,41,0.78) 24%, rgba(2,13,41,0) 100%)",
            }}
          />
        </div>

        {/* === ROW 1: TWO-LINE HERO HEADLINE === */}
        <div className="relative z-20 row-start-1 w-full lg:w-[44%]">
          <h1 className="font-hero text-[clamp(34px,10.5vw,60px)] font-normal uppercase leading-[0.94] tracking-[-0.02em] lg:text-[clamp(54px,6vw,96px)]">
            <span className="block overflow-hidden">
              <span
                data-hero-line-1
                className="block whitespace-nowrap text-[var(--hero-cream)] will-change-transform"
              >
                SCROLL INTO
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                data-hero-line-2
                className="block whitespace-nowrap text-[var(--hero-pink)] will-change-transform"
              >
                THE SCOOP.
              </span>
            </span>
          </h1>
        </div>

        {/* === ROW 3: PISTACHIO CRUNCH CONE CUTOUT + PRODUCT COPY === */}
        <div className="relative z-20 row-start-3 w-full lg:mt-[clamp(18px,2.8vh,34px)] lg:w-[43%]">
          <div className="flex flex-nowrap items-center gap-3.5 sm:gap-4 lg:items-center">
            <div
              data-hero-cone
              className="relative h-[126px] w-[90px] shrink-0 lg:h-[190px] lg:w-[138px]"
            >
              <div
                ref={coneFloatRef}
                className="h-full w-full will-change-transform"
              >
                <Image
                  src="/assets/hero/Pistachio-Crunch.webp"
                  alt="Pistachio Crunch waffle cone"
                  width={1024}
                  height={1536}
                  priority
                  sizes="(max-width: 1023px) 90px, 138px"
                  className="h-full w-full cursor-pointer object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.45)] transition-[transform,filter] duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.06] hover:drop-shadow-[0_20px_30px_rgba(0,0,0,0.58)]"
                />
              </div>
            </div>

            <div data-hero-product className="min-w-0 flex-1">
              <h2 className="font-serif-editorial text-[clamp(28px,8.5vw,44px)] leading-[1.02] tracking-[-0.02em] text-white lg:text-[clamp(38px,3.3vw,54px)]">
                <span className="block font-bold">Pistachio</span>
                <span className="block font-semibold italic text-[var(--hero-cream)]">
                  Crunch
                </span>
              </h2>
              <p className="mt-2 hidden max-w-[32ch] font-sans text-[16px] font-medium leading-[1.45] text-[var(--hero-cream)]/92 sm:block lg:text-[17px]">
                Pistachio ice cream, dark chocolate and a handful of roasted
                pistachios.
              </p>
            </div>
          </div>

          {/* Mobile description below when horizontal space beside cone is narrow */}
          <p className="mt-2 max-w-[36ch] font-sans text-[15px] font-medium leading-[1.45] text-[var(--hero-cream)]/92 sm:hidden">
            Pistachio ice cream, dark chocolate and a handful of roasted
            pistachios.
          </p>
        </div>

        {/* === ROW 4: PRIMARY HERO CTA (Aligned with Headline Left Edge) === */}
        <div
          data-hero-cta
          className="relative z-20 row-start-4 w-full lg:mt-[clamp(20px,3vh,36px)] lg:w-[42%]"
        >
          <a
            href={HERO_CTA_CONFIG.href}
            onClick={(e) => {
              e.preventDefault();
              if (HERO_CTA_CONFIG.available) {
                window.dispatchEvent(
                  new CustomEvent("br:select-signature-flavour", {
                    detail: { id: "pistachio-crunch" },
                  })
                );
                scrollToSection(HERO_CTA_CONFIG.href);
              }
            }}
            aria-label="Taste the drop — explore Pistachio Crunch in Signature Flavours"
            className="group inline-flex h-[52px] min-h-[50px] w-full items-center justify-center gap-3 rounded-full bg-[var(--hero-cta)] px-8 font-sans text-[17px] font-bold tracking-[-0.01em] text-white transition-[transform,background-color,box-shadow] duration-[250ms] ease-out hover:-translate-y-[2px] hover:bg-[var(--hero-cta-hover)] hover:shadow-[0_12px_28px_rgba(255,0,127,0.38)] active:translate-y-0 active:scale-[0.98] sm:w-auto sm:min-w-[268px] lg:h-[62px] lg:text-[19px]"
          >
            <span>{HERO_CTA_CONFIG.label}</span>
            <ArrowRight
              className="h-5 w-5 transition-transform duration-[250ms] ease-out group-hover:translate-x-[5px]"
              strokeWidth={2.5}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
