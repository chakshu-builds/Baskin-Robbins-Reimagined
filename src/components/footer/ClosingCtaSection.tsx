"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { scrollToSection } from "@/data/navigation";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { GSAP_EASES } from "@/lib/motion-config";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Closing CTA band ("One more scoop?") with a melting pink SVG transition
 * over warm vanilla #FFF5E7.
 */
export function ClosingCtaSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const meltRef = useRef<SVGSVGElement | null>(null);
  const prefersReduced = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    const el = sectionRef.current;
    const melt = meltRef.current;
    if (!el || !melt || prefersReduced) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        melt,
        { scaleY: 0.65, transformOrigin: "top center" },
        {
          scaleY: 1,
          duration: 0.7,
          ease: GSAP_EASES.primaryOut,
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="closing-cta"
      ref={sectionRef}
      aria-label="Explore flavours"
      className="relative isolate w-full overflow-x-clip bg-[#FFF5E7]"
    >
      {/* Compact Pink Band (~120px desktop) */}
      <div className="bg-[#FF087A] px-5 py-7 sm:px-[5vw] lg:py-8">
        <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <h2 className="font-hero text-[clamp(32px,4vw,52px)] font-normal leading-none tracking-[-0.02em] text-[#FFF5E7]">
            One more scoop?
          </h2>

          <a
            href="#signature-flavours"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#signature-flavours", { focusTarget: true });
            }}
            className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#071638] px-7 font-sans text-[15px] font-bold text-white shadow-[0_10px_24px_rgba(7,22,56,0.22)] transition-[transform,background-color] duration-250 hover:scale-[1.03] hover:bg-[#142758] focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-3 active:scale-[0.97] sm:text-[16px]"
          >
            <span>Explore flavours</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={2.5}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* Reserved Melt SVG Transition */}
      <div className="relative h-[56px] w-full overflow-hidden sm:h-[84px] lg:h-[104px]">
        <svg
          ref={meltRef}
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="block h-full w-full will-change-transform"
        >
          <path
            fill="#FF087A"
            d="M0 0H1440V31Q1360 16 1290 35T1140 30Q1097 19 1097 56C1097 104 1043 103 1043 57Q1043 22 986 33T800 29Q741 19 741 45C741 78 705 78 705 46Q705 24 650 32T460 29Q368 10 368 61C368 119 305 119 305 63Q305 20 240 34T0 27Z"
          />
        </svg>
      </div>
    </section>
  );
}
