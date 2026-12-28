"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  CAROUSEL_ITEMS,
  INITIAL_CAROUSEL_INDEX,
  INITIAL_CATEGORY_INDEX,
  type DessertCategoryItem,
} from "@/data/dessert-categories";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
const LazyDessertStudio = dynamic(
  () =>
    import("@/features/dessert-studio/components/DessertStudio").then(
      (mod) => mod.DessertStudio
    ),
  { ssr: false }
);

interface DecorSpec {
  src: string;
  left?: string;
  right?: string;
  top: string;
  width: string;
  rotate: number;
}

const CATEGORY_DECOR: Record<DessertCategoryItem["id"], DecorSpec[]> = {
  "waffle-bowls": [
    { src: "/assets/signature/strawberry-half.webp", left: "1%", top: "10%", width: "14%", rotate: -18 },
    { src: "/assets/signature/strawberry-slice.webp", right: "1%", top: "14%", width: "12%", rotate: 14 },
    { src: "/assets/signature/shards.webp", left: "4%", top: "44%", width: "9%", rotate: 22 },
  ],
  cones: [
    { src: "/assets/signature/kernel.webp", left: "12%", top: "14%", width: "11%", rotate: -22 },
    { src: "/assets/signature/kernel.webp", right: "12%", top: "22%", width: "10%", rotate: 18 },
    { src: "/assets/signature/crumbs.webp", left: "14%", top: "38%", width: "11%", rotate: 12 },
    { src: "/assets/signature/crumbs.webp", right: "14%", top: "44%", width: "10%", rotate: -15 },
  ],
  sundaes: [
    { src: "/assets/signature/curl-a.webp", left: "7%", top: "3%", width: "12%", rotate: -16 },
    { src: "/assets/signature/curl-b.webp", right: "7%", top: "5%", width: "11.5%", rotate: 14 },
  ],
  milkshakes: [
    { src: "/assets/signature/strawberry.webp", left: "10%", top: "16%", width: "13%", rotate: -14 },
    { src: "/assets/signature/strawberry-bits.webp", right: "10%", top: "22%", width: "11%", rotate: 20 },
    { src: "/assets/signature/strawberry-bits.webp", left: "12%", top: "44%", width: "9.5%", rotate: -24 },
  ],
  cups: [
    { src: "/assets/dessert-studio/layered/sprinkles.webp", left: "6%", top: "16%", width: "15%", rotate: -10 },
    { src: "/assets/dessert-studio/layered/sprinkles.webp", right: "6%", top: "22%", width: "13.5%", rotate: 16 },
  ],
};

const PRODUCT_GEOMETRY_BY_ID: Record<
  DessertCategoryItem["id"],
  {
    aspect: number;
    activeHeightRatio: number;
    visibleFillH: number;
    contactWidth: string;
    ambientWidth: string;
  }
> = {
  "waffle-bowls": {
    aspect: 1.5,
    activeHeightRatio: 0.72,
    visibleFillH: 0.961,
    contactWidth: "74%",
    ambientWidth: "96%",
  },
  cones: {
    aspect: 0.667,
    activeHeightRatio: 0.88,
    visibleFillH: 0.98,
    contactWidth: "46%",
    ambientWidth: "74%",
  },
  sundaes: {
    aspect: 1.011,
    activeHeightRatio: 0.87,
    visibleFillH: 1.0,
    contactWidth: "62%",
    ambientWidth: "88%",
  },
  milkshakes: {
    aspect: 0.667,
    activeHeightRatio: 0.88,
    visibleFillH: 0.99,
    contactWidth: "58%",
    ambientWidth: "84%",
  },
  cups: {
    aspect: 0.949,
    activeHeightRatio: 0.78,
    visibleFillH: 1.0,
    contactWidth: "66%",
    ambientWidth: "90%",
  },
};

/**
 * Maps an item index relative to activeIndex into {-2, -1, 0, 1, 2}
 * so all 5 products remain visible across the desktop stage.
 */
function getRelativeSlot(index: number, activeIndex: number, total: number): number {
  let diff = (index - activeIndex + total) % total;
  if (diff > Math.floor(total / 2)) diff -= total;
  return diff;
}

/**
 * Section 04 — Dessert Category Carousel ("What's your craving?") & Dessert Studio.
 * Displays all 5 categories on soft blush pink with a warm ivory centre spotlight,
 * curved baseline, realistic contact shadows, and category-specific accents.
 */
export function CategoryCarouselSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const imgBoxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const exploreBtnRef = useRef<HTMLButtonElement | null>(null);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const isFirstRenderRef = useRef(true);

  const prefersReduced = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(INITIAL_CAROUSEL_INDEX);
  const [studioCategoryIndex, setStudioCategoryIndex] = useState(
    INITIAL_CATEGORY_INDEX
  );
  const [isStudioOpen, setIsStudioOpen] = useState(false);

  const totalCount = CAROUSEL_ITEMS.length;
  const activeItem = CAROUSEL_ITEMS[activeIndex];
  const isCustomizable = activeItem.studioCategoryIndex !== null;
  const formattedIndex = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(totalCount).padStart(2, "0");
  const progressPct = ((activeIndex + 1) / totalCount) * 100;

  // Dynamically size product boxes from actual stage height & position with single scale
  const layoutCarousel = useCallback(
    (immediate: boolean) => {
      const stage = stageRef.current;
      if (!stage) return;

      const stageW = stage.clientWidth || 1200;
      const stageH = stage.clientHeight || 420;
      const vw = window.innerWidth || 1440;
      const isNarrow = vw < 768;
      const isTablet = vw >= 768 && vw < 1100;

      // Reserve bottom space for contact shadow + 22px gap + category label
      const reservedBottom = isNarrow ? 58 : 72;
      const availableH = Math.max(180, stageH - reservedBottom);

      const isWaffleActive = CAROUSEL_ITEMS[activeIndex]?.id === "waffle-bowls";
      const offset1 = isNarrow
        ? stageW * (isWaffleActive ? 0.41 : 0.38)
        : isTablet
          ? stageW * (isWaffleActive ? 0.245 : 0.22)
          : stageW * (isWaffleActive ? 0.235 : 0.205);
      const offset2 = isNarrow
        ? stageW * (isWaffleActive ? 0.88 : 0.84)
        : isTablet
          ? stageW * (isWaffleActive ? 0.425 : 0.41)
          : stageW * (isWaffleActive ? 0.415 : 0.395);

      CAROUSEL_ITEMS.forEach((item, idx) => {
        const node = itemRefs.current[idx];
        const imgBox = imgBoxRefs.current[idx];
        if (!node || !imgBox) return;

        const geom = PRODUCT_GEOMETRY_BY_ID[item.id];
        // Compensate for transparent vertical padding inside PNG so visible height hits target %
        let targetH = (availableH * geom.activeHeightRatio) / geom.visibleFillH;
        let targetW = targetH * geom.aspect;

        if (item.id === "waffle-bowls") {
          const maxBowlW = isNarrow ? stageW * 0.68 : stageW * 0.245;
          if (targetW > maxBowlW) {
            targetW = maxBowlW;
            targetH = targetW / geom.aspect;
          }
        } else {
          const maxProdW = isNarrow ? stageW * 0.62 : stageW * 0.22;
          if (targetW > maxProdW) {
            targetW = maxProdW;
            targetH = targetW / geom.aspect;
          }
        }

        imgBox.style.width = `${Math.round(targetW)}px`;
        imgBox.style.height = `${Math.round(targetH)}px`;

        const slot = getRelativeSlot(idx, activeIndex, totalCount);
        const absSlot = Math.abs(slot);

        const x =
          slot === 0
            ? 0
            : slot === -1
              ? -offset1
              : slot === 1
                ? offset1
                : slot === -2
                  ? -offset2
                  : offset2;

        const y =
          slot === 0
            ? 0
            : absSlot === 1
              ? isNarrow
                ? -8
                : -16
              : isNarrow
                ? -16
                : -30;

        // Single clean scale transform:
        // Active Sundae +21%, active Waffle Bowl +18%; Cones/Milkshakes/Cups & all inactive unchanged
        const activeScale =
          item.id === "sundaes"
            ? 1.21
            : item.id === "waffle-bowls"
              ? 1.18
              : 1;
        const scale =
          slot === 0
            ? activeScale
            : absSlot === 1
              ? isNarrow
                ? 0.73
                : 0.78
              : 0.67;
        const rotation =
          slot === 0 ? 0 : slot === -1 ? -2.2 : slot === 1 ? 2.2 : slot < 0 ? -3.5 : 3.5;

        const opacity = isNarrow
          ? slot === 0
            ? 1
            : absSlot === 1
              ? 0.72
              : 0
          : absSlot === 2
            ? 0.96
            : 1;

        const zIndex = slot === 0 ? 20 : absSlot === 1 ? 12 : 6;
        gsap.set(node, { zIndex });

        if (immediate) {
          gsap.set(node, { xPercent: 0, x, y, scale, rotation, opacity });
        } else {
          gsap.to(node, {
            xPercent: 0,
            x,
            y,
            scale,
            rotation,
            opacity,
            duration: 0.72,
            ease: "power3.out",
            overwrite: "auto",
          });
        }
      });
    },
    [activeIndex, totalCount]
  );

  useIsomorphicLayoutEffect(() => {
    if (!sectionRef.current) return;
    ensureGsapRegistered();
    const immediate = isFirstRenderRef.current || prefersReduced;
    isFirstRenderRef.current = false;
    layoutCarousel(immediate);
  }, [layoutCarousel, prefersReduced]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const ro = new ResizeObserver(() => layoutCarousel(true));
    ro.observe(stage);
    return () => ro.disconnect();
  }, [layoutCarousel]);

  const selectCarouselIndex = useCallback(
    (targetIndex: number) => {
      const normalized = (targetIndex + totalCount) % totalCount;
      setActiveIndex(normalized);
      const nextStudioIdx = CAROUSEL_ITEMS[normalized].studioCategoryIndex;
      if (nextStudioIdx !== null) {
        setStudioCategoryIndex(nextStudioIdx);
      }
    },
    [totalCount]
  );

  const handleStudioCategoryChange = useCallback((catIdx: number) => {
    setStudioCategoryIndex(catIdx);
    const matchingCarouselIdx = CAROUSEL_ITEMS.findIndex(
      (item) => item.studioCategoryIndex === catIdx
    );
    if (matchingCarouselIdx !== -1) {
      setActiveIndex(matchingCarouselIdx);
    }
  }, []);

  const handleCloseStudio = useCallback(() => {
    setIsStudioOpen(false);
    window.setTimeout(() => {
      exploreBtnRef.current?.focus();
    }, 30);
  }, []);

  return (
    <section
      id="dessert-studio"
      ref={sectionRef}
      aria-label="Explore our menu"
      style={{
        background:
          "radial-gradient(ellipse 46% 58% at 50% 56%, #FFF1DF 0%, #FFE0ED 44%, #FFD1E3 82%)",
      }}
      className="relative isolate w-full scroll-mt-20 overflow-x-clip text-[#081839] lg:scroll-mt-24"
    >
      <span id="dessert-menu" className="sr-only" aria-hidden="true" />
      <div className="sr-only" aria-live="polite">
        {`Selected category ${activeIndex + 1} of ${totalCount}: ${activeItem.name}`}
      </div>

      <div className="mx-auto grid w-full max-w-[1560px] grid-rows-[auto_auto_auto] gap-0 px-3 pt-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-4 sm:pt-10 md:px-[4.5vw] md:pb-11 lg:pt-10 lg:pb-12">
        {/* === REGION 1: HEADER (Eyebrow & Heading) === */}
        <header className="text-center">
          <div className="inline-flex items-center gap-3.5 font-sans text-[12px] font-bold uppercase tracking-[0.22em] text-[#081839] sm:text-[13px]">
            <span
              aria-hidden="true"
              className="inline-block h-[2.5px] w-8 rounded-full bg-[#FF087A]"
            />
            <span>EXPLORE OUR MENU</span>
            <span
              aria-hidden="true"
              className="inline-block h-[2.5px] w-8 rounded-full bg-[#FF087A]"
            />
          </div>

          <h2 className="mt-2 font-hero text-[clamp(46px,7.2vw,104px)] font-normal leading-[0.95] tracking-[-0.015em] text-[#081839]">
            <span>What’s your </span>
            <span className="relative inline-block -rotate-[2deg] pb-2 font-script text-[1.14em] font-bold text-[#FF087A]">
              craving?
              <svg
                aria-hidden="true"
                viewBox="0 0 220 22"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-full"
              >
                <path
                  d="M4 16C62 5 148 3 216 11"
                  stroke="#FF087A"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
        </header>

        {/* === REGION 2: DEDICATED PRODUCT REGION (30px clearance below heading) === */}
        <div
          ref={stageRef}
          tabIndex={0}
          role="region"
          aria-roledescription="dessert category carousel"
          aria-label="Dessert categories. Use left and right arrow keys or swipe horizontally to browse."
          onPointerDown={(e) => {
            pointerStartRef.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerUp={(e) => {
            if (!pointerStartRef.current) return;
            const dx = e.clientX - pointerStartRef.current.x;
            const dy = e.clientY - pointerStartRef.current.y;
            pointerStartRef.current = null;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.15) {
              selectCarouselIndex(dx < 0 ? activeIndex + 1 : activeIndex - 1);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              selectCarouselIndex(activeIndex + 1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              selectCarouselIndex(activeIndex - 1);
            }
          }}
          className="relative mx-auto mt-[46px] flex h-[clamp(300px,46vh,420px)] w-full cursor-grab items-end justify-center pb-2 select-none touch-pan-y active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-4 lg:mt-[50px] lg:h-[clamp(340px,52vh,490px)]"
        >
          {/* Warm Ivory Spotlight Behind Active Centre Product */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 left-1/2 h-[84%] w-[380px] -translate-x-1/2 rounded-full blur-2xl sm:w-[460px] lg:w-[540px]"
            style={{
              background:
                "radial-gradient(ellipse closest-side, rgba(255,244,226,0.96) 0%, rgba(255,226,236,0.58) 54%, transparent 94%)",
            }}
          />

          {CAROUSEL_ITEMS.map((category, idx) => {
            const isSelected = idx === activeIndex;
            const slot = getRelativeSlot(idx, activeIndex, totalCount);
            const isAdjacent = Math.abs(slot) === 1;
            const decorList = CATEGORY_DECOR[category.id];
            const geom = PRODUCT_GEOMETRY_BY_ID[category.id];

            return (
              <button
                key={category.id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => selectCarouselIndex(idx)}
                aria-pressed={isSelected}
                aria-label={`${category.name}${isSelected ? " (selected)" : ""}`}
                className="group absolute bottom-2 flex origin-bottom cursor-pointer flex-col items-center focus:outline-none focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-4"
              >
                {/* Subtle Ambient Illumination Behind Adjacent Products */}
                {isAdjacent && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-12 left-1/2 h-[68%] w-[90%] -translate-x-1/2 rounded-full blur-xl"
                    style={{
                      background:
                        "radial-gradient(ellipse closest-side, rgba(255,241,223,0.52) 0%, transparent 90%)",
                    }}
                  />
                )}

                {/* Category-Specific Decorative Accents Around Active Product */}
                {isSelected && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 bottom-14 z-20"
                  >
                    {category.id === "sundaes" && (
                      <>
                        <svg
                          viewBox="0 0 60 50"
                          fill="none"
                          className="absolute top-6 -left-3 h-10 w-10"
                        >
                          <path d="M42 30L16 14" stroke="#FF087A" strokeWidth="4.2" strokeLinecap="round" />
                          <path d="M36 40L8 34" stroke="#FF087A" strokeWidth="4.2" strokeLinecap="round" />
                          <path d="M46 18L34 4" stroke="#FF087A" strokeWidth="4.2" strokeLinecap="round" />
                        </svg>
                        <svg
                          viewBox="0 0 60 50"
                          fill="none"
                          className="absolute top-6 -right-3 h-10 w-10"
                        >
                          <path d="M18 30L44 14" stroke="#FF087A" strokeWidth="4.2" strokeLinecap="round" />
                          <path d="M24 40L52 34" stroke="#FF087A" strokeWidth="4.2" strokeLinecap="round" />
                          <path d="M14 18L26 4" stroke="#FF087A" strokeWidth="4.2" strokeLinecap="round" />
                        </svg>
                      </>
                    )}

                    {decorList.map((dec, dIdx) => (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        key={`${category.id}-dec-${dIdx}`}
                        src={dec.src}
                        alt=""
                        style={{
                          left: dec.left,
                          right: dec.right,
                          top: dec.top,
                          width: dec.width,
                          transform: `rotate(${dec.rotate}deg)`,
                        }}
                        className="absolute object-contain drop-shadow-[0_8px_10px_rgba(74,33,24,0.22)]"
                      />
                    ))}
                  </div>
                )}

                {/* Dynamically Sized Photorealistic Transparent Product Image */}
                <div
                  ref={(el) => {
                    imgBoxRefs.current[idx] = el;
                  }}
                  className="relative z-10 h-[220px] w-[220px]"
                >
                  <Image
                    src={category.preview}
                    alt=""
                    fill
                    unoptimized
                    loading="eager"
                    draggable={false}
                    sizes="(max-width: 639px) 260px, (max-width: 1023px) 320px, 380px"
                    className="pointer-events-none object-contain object-bottom"
                  />
                </div>

                {/* Dual-Layer Ground Shadows (Ambient Burgundy + Stronger Dark Brown Contact) */}
                <div className="relative -mt-1.5 flex w-full flex-col items-center">
                  <div
                    aria-hidden="true"
                    className={`h-5 rounded-full blur-[22px] transition-opacity duration-500 ${
                      isSelected ? "opacity-100" : "opacity-70"
                    }`}
                    style={{
                      width: geom.ambientWidth,
                      background:
                        "radial-gradient(ellipse closest-side at center, rgba(110,22,58,0.18) 0%, rgba(110,22,58,0.06) 58%, transparent 96%)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className={`-mt-3.5 h-3 rounded-full blur-[7px] transition-opacity duration-500 ${
                      isSelected ? "opacity-100" : "opacity-75"
                    }`}
                    style={{
                      width: geom.contactWidth,
                      background:
                        "radial-gradient(ellipse closest-side at center, rgba(48,16,12,0.42) 0%, rgba(48,16,12,0.16) 55%, transparent 94%)",
                    }}
                  />
                </div>

                {/* Category Label (22px gap below product/shadow; desktop & tablet only) */}
                <span
                  className={`mt-4 hidden origin-top font-hero font-normal tracking-[-0.01em] transition-[color,transform] duration-500 md:inline-block ${
                    isSelected
                      ? "scale-[1.16] text-[26px] text-[#FF087A] sm:text-[29px] lg:text-[32px]"
                      : "scale-100 text-[24px] text-[#081839] group-hover:text-[#FF087A] sm:text-[27px] lg:text-[30px]"
                  }`}
                >
                  {category.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* === MOBILE-ONLY INDEPENDENT CATEGORY LABELS (Prevents edge clipping) === */}
        <div
          aria-label="Category labels"
          className="mt-2 grid grid-cols-[1fr_auto_1fr] items-baseline gap-2 px-1 text-center md:hidden"
        >
          {[-1, 0, 1].map((rel) => {
            const targetIdx = (activeIndex + rel + totalCount) % totalCount;
            const cat = CAROUSEL_ITEMS[targetIdx];
            const isCenter = rel === 0;
            return (
              <button
                key={`mobile-label-${cat.id}`}
                type="button"
                onClick={() => selectCarouselIndex(targetIdx)}
                aria-current={isCenter ? "true" : undefined}
                className={`min-h-[44px] cursor-pointer px-1 font-hero font-normal tracking-[-0.01em] leading-none transition-colors ${
                  isCenter
                    ? "text-[clamp(22px,6.8vw,28px)] text-[#FF087A]"
                    : rel === -1
                      ? "text-left text-[clamp(14px,4vw,18px)] text-[#081839]/85 hover:text-[#FF087A]"
                      : "text-right text-[clamp(14px,4vw,18px)] text-[#081839]/85 hover:text-[#FF087A]"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* === REGION 3: CONTROLS (Arrows, CTA & Counter) === */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-3.5 px-1 md:mt-6 md:px-0">
          {/* Left: Two Circular Navy Outlined Navigation Arrows (48-58px) */}
          <div className="order-2 flex items-center gap-3 md:order-none md:gap-3.5">
            <button
              type="button"
              onClick={() => selectCarouselIndex(activeIndex - 1)}
              aria-label="Previous dessert category"
              className="inline-flex h-12 w-12 min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border-2 border-[#081839] text-[#081839] transition-colors duration-250 hover:bg-[#081839] hover:text-white lg:h-[58px] lg:w-[58px]"
            >
              <ArrowLeft className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => selectCarouselIndex(activeIndex + 1)}
              aria-label="Next dessert category"
              className="inline-flex h-12 w-12 min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border-2 border-[#081839] text-[#081839] transition-colors duration-250 hover:bg-[#081839] hover:text-white lg:h-[58px] lg:w-[58px]"
            >
              <ArrowRight className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>

          {/* Centre: Large Navy Pill CTA */}
          <button
            ref={exploreBtnRef}
            type="button"
            disabled={!isCustomizable}
            aria-expanded={isCustomizable ? isStudioOpen : undefined}
            aria-controls={isCustomizable ? "dessert-3d-preview" : undefined}
            onClick={() => {
              if (!isCustomizable) return;
              setIsStudioOpen((prev) => !prev);
            }}
            className="group order-1 inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#081839] px-5 font-sans text-[15px] font-bold text-white transition-[transform,background-color,opacity,box-shadow] duration-250 ease-out hover:-translate-y-0.5 hover:bg-[#132856] hover:shadow-[0_10px_24px_rgba(8,24,57,0.2)] active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:translate-y-0 sm:px-8 sm:text-[17px] md:order-none md:min-h-[54px] md:w-auto md:min-w-[268px] md:gap-3 lg:min-h-[60px] lg:px-10 lg:text-[19px]"
          >
            <span>{activeItem.ctaLabel}</span>
            {isCustomizable && (
              <ArrowRight
                className="h-5 w-5 shrink-0 transition-transform duration-250 ease-out group-hover:translate-x-1.5"
                strokeWidth={2.4}
                aria-hidden="true"
              />
            )}
          </button>

          {/* Right: Minimal Progress Line + Dynamic Category Counter */}
          <div className="order-3 flex items-center gap-3.5 font-sans text-[15px] font-bold tabular-nums tracking-wider text-[#081839] md:order-none">
            <span
              aria-hidden="true"
              className="relative hidden h-[2.5px] w-14 overflow-hidden rounded-full bg-[#081839]/25 sm:inline-block"
            >
              <span
                className="absolute inset-y-0 left-0 rounded-full bg-[#FF087A] transition-[width] duration-500 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </span>
            <span>
              {formattedIndex} / {formattedTotal}
            </span>
          </div>
        </div>
      </div>

      {/* === FULL-WIDTH ART-DIRECTED DESSERT STUDIO === */}
      {isStudioOpen && (
        <LazyDessertStudio
          activeCategoryIndex={studioCategoryIndex}
          onSelectCategory={handleStudioCategoryChange}
          onClose={handleCloseStudio}
        />
      )}
    </section>
  );
}
