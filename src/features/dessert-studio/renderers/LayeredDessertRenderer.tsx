"use client";

import { useEffect, useMemo, useRef } from "react";
import { type DessertCategoryItem } from "@/data/dessert-categories";
import {
  type BaseId,
  LAYERED_BASE_URLS,
  LAYERED_FLAVOUR_URLS,
  type MilkshakeFlavourId,
  SUNDAE_EXTRA_TOPPINGS,
  SUNDAE_SAUCE_OPTIONS,
  type SundaeExtraToppingKey,
  type SundaeSauceId,
} from "@/data/dessert-customizer";
import { BASE_PROFILES } from "@/features/dessert-studio/config/layeredConfig";
import { MilkshakeLayer } from "@/features/dessert-studio/renderers/MilkshakeLayer";
import { ScoopLayer } from "@/features/dessert-studio/renderers/ScoopLayer";
import { ToppingLayer } from "@/features/dessert-studio/renderers/ToppingLayer";
import { GarnishLayer } from "@/features/dessert-studio/renderers/GarnishLayer";
import { type BaseCustomization } from "@/store/builder-store";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface LayeredScoopItem {
  id: string;
  name: string;
  imageUrl: string;
}

export interface LayeredDessertRendererProps {
  categoryId: DessertCategoryItem["id"];
  baseId: BaseId;
  baseLabel: string;
  scoops: LayeredScoopItem[];
  customization: BaseCustomization;
  milkshakeShake: MilkshakeFlavourId;
}

/**
 * Persistent layered photorealistic dessert renderer.
 * Every ingredient layer owns an independent GSAP animation lifecycle:
 * adding or removing one ingredient never replays previously assembled layers.
 */
export function LayeredDessertRenderer({
  categoryId,
  baseId,
  baseLabel,
  scoops,
  customization,
  milkshakeShake,
}: LayeredDessertRendererProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const scoopRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sauceRefs = useRef<(HTMLImageElement | null)[]>([]);
  const waferRef = useRef<HTMLImageElement | null>(null);
  const cherryRef = useRef<HTMLImageElement | null>(null);
  const strawRef = useRef<HTMLImageElement | null>(null);

  // Previous-state trackers for independent per-ingredient animation
  const prevCategoryRef = useRef<DessertCategoryItem["id"]>(categoryId);
  const prevScoopIdsRef = useRef<string[]>([]);
  const prevSauceRef = useRef<SundaeSauceId>("none");
  const prevWaferRef = useRef<boolean>(false);
  const prevCherryRef = useRef<boolean>(false);
  const prevStrawRef = useRef<boolean>(false);
  const prevToppingsRef = useRef<Partial<Record<SundaeExtraToppingKey, boolean>>>({});

  const prefersReduced = useReducedMotion();

  const profile = BASE_PROFILES[categoryId];
  const isMilkshake = categoryId === "milkshakes";
  const isSundae = categoryId === "sundaes";
  const isWaffleBowl = categoryId === "waffle-bowls";

  const hasContent = isMilkshake
    ? milkshakeShake !== "empty"
    : scoops.length > 0;

  // Sundae uses empty glass before flavour selection, and fixed vanilla+chocolate filled base once a scoop is selected
  const baseUrl = isSundae
    ? hasContent
      ? "/assets/dessert-studio/layered/glass-filled.webp"
      : "/assets/dessert-studio/layered/glass-empty.webp"
    : isWaffleBowl
      ? "/assets/dessert-studio/layered/basket-empty.webp"
      : isMilkshake
        ? "/assets/dessert-studio/layered/shake-empty.webp"
        : LAYERED_BASE_URLS[baseId];

  const layout =
    profile.scoopLayouts[Math.min(scoops.length, 3)] ??
    profile.scoopLayouts[1] ??
    [];
  const apex = layout.length > 0 ? layout[layout.length - 1][1] + 5 : 30;

  const sauceOption = SUNDAE_SAUCE_OPTIONS.find(
    (s) => s.id === customization.sauce
  );
  const showSauce = hasContent && !isMilkshake && Boolean(sauceOption?.url);
  const showMilkshakeCream =
    hasContent && isMilkshake && customization.cream;
  const showWafer =
    hasContent && (isSundae || isMilkshake) && customization.wafer;
  const showCherry =
    hasContent && (isSundae || isMilkshake) && customization.cherry;
  const showStraw = hasContent && isMilkshake && customization.straw;

  const activeToppings = useMemo(
    () =>
      hasContent
        ? SUNDAE_EXTRA_TOPPINGS.filter((t) => customization.toppings[t.key])
        : [],
    [hasContent, customization.toppings]
  );

  // Preload active layered assets once on mount (prevents repeated Image allocation on base switches)
  useEffect(() => {
    const urls = [
      "/assets/dessert-studio/layered/glass-empty.webp",
      "/assets/dessert-studio/layered/glass-filled.webp",
      "/assets/dessert-studio/layered/basket-empty.webp",
      "/assets/dessert-studio/layered/shake-empty.webp",
      "/assets/dessert-studio/layered/strawberry-cream.webp",
      "/assets/dessert-studio/layered/chocolate-cream.webp",
      "/assets/dessert-studio/layered/vanilla-cream.webp",
      "/assets/dessert-studio/layered/shake-strawberry.webp",
      "/assets/dessert-studio/layered/shake-chocolate.webp",
      "/assets/dessert-studio/layered/shake-vanilla.webp",
      "/assets/dessert-studio/layered/chocolate-wafer.webp",
      "/assets/dessert-studio/layered/pink-straw.webp",
      "/assets/dessert-studio/layered/cherry.webp",
      ...Object.values(LAYERED_FLAVOUR_URLS),
    ];
    urls.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

  // Reset trackers when switching base category cleanly
  useEffect(() => {
    if (prevCategoryRef.current !== categoryId) {
      prevCategoryRef.current = categoryId;
      prevScoopIdsRef.current = scoops.map((s) => s.id);
      prevSauceRef.current = customization.sauce;
      prevWaferRef.current = customization.wafer;
      prevCherryRef.current = customization.cherry;
      prevStrawRef.current = customization.straw;
      prevToppingsRef.current = { ...customization.toppings };
    }
  }, [categoryId, scoops, customization]);

  // 1. Independent Scoop Entrance (ONLY animates newly added or replaced slot)
  useEffect(() => {
    if (isMilkshake || prefersReduced) {
      prevScoopIdsRef.current = scoops.map((s) => s.id);
      return;
    }
    ensureGsapRegistered();
    const prevIds = prevScoopIdsRef.current;

    scoops.forEach((scoop, idx) => {
      const node = scoopRefs.current[idx];
      if (!node) return;
      const isNewOrReplaced =
        idx >= prevIds.length || prevIds[idx] !== scoop.id;
      if (isNewOrReplaced) {
        gsap.killTweensOf(node);
        gsap.fromTo(
          node,
          { yPercent: -62, opacity: 0, scale: 0.92 },
          {
            yPercent: 0,
            opacity: 1,
            scale: 1,
            duration: 0.46,
            ease: "back.out(1.26)",
            clearProps: "transform,opacity",
          }
        );
      }
    });

    prevScoopIdsRef.current = scoops.map((s) => s.id);
  }, [isMilkshake, scoops, prefersReduced]);

  // 2. Independent Sauce Downward Pour Reveal
  useEffect(() => {
    if (!showSauce || prefersReduced) {
      prevSauceRef.current = customization.sauce;
      return;
    }
    if (prevSauceRef.current !== customization.sauce) {
      ensureGsapRegistered();
      const targets = sauceRefs.current.filter(
        (el): el is HTMLImageElement => Boolean(el)
      );
      if (targets.length > 0) {
        gsap.killTweensOf(targets);
        gsap.fromTo(
          targets,
          { clipPath: "inset(0% 0% 100% 0%)", opacity: 0.85 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.56,
            ease: "power2.out",
            clearProps: "clipPath,opacity",
          }
        );
      }
    }
    prevSauceRef.current = customization.sauce;
  }, [showSauce, customization.sauce, prefersReduced]);

  // 3. Independent Chocolate Wafer Diagonal Insertion
  useEffect(() => {
    if (!showWafer || prefersReduced) {
      prevWaferRef.current = showWafer;
      return;
    }
    if (!prevWaferRef.current && waferRef.current) {
      ensureGsapRegistered();
      gsap.killTweensOf(waferRef.current);
      gsap.fromTo(
        waferRef.current,
        { x: 18, y: -24, opacity: 0 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.46,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }
    prevWaferRef.current = showWafer;
  }, [showWafer, prefersReduced]);

  // 5. Independent Cherry Drop
  useEffect(() => {
    if (!showCherry || prefersReduced) {
      prevCherryRef.current = showCherry;
      return;
    }
    if (!prevCherryRef.current && cherryRef.current) {
      ensureGsapRegistered();
      gsap.killTweensOf(cherryRef.current);
      gsap.fromTo(
        cherryRef.current,
        { y: -28, opacity: 0, scale: 0.92 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.42,
          ease: "back.out(1.4)",
          clearProps: "transform,opacity",
        }
      );
    }
    prevCherryRef.current = showCherry;
  }, [showCherry, prefersReduced]);

  // 6. Independent Straw Insertion
  useEffect(() => {
    if (!showStraw || prefersReduced) {
      prevStrawRef.current = showStraw;
      return;
    }
    if (!prevStrawRef.current && strawRef.current) {
      ensureGsapRegistered();
      gsap.killTweensOf(strawRef.current);
      gsap.fromTo(
        strawRef.current,
        { y: -32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }
    prevStrawRef.current = showStraw;
  }, [showStraw, prefersReduced]);

  // 6. Independent Staggered Toppings Fall (All Dessert Categories)
  useEffect(() => {
    if (!hasContent || prefersReduced) {
      prevToppingsRef.current = { ...customization.toppings };
      return;
    }
    ensureGsapRegistered();
    const prevMap = prevToppingsRef.current;

    activeToppings.forEach((t) => {
      if (!prevMap[t.key]) {
        const pieceEls = stageRef.current?.querySelectorAll<HTMLElement>(
          `[data-topping-piece="${t.key}"]`
        );
        if (!pieceEls?.length) return;
        const totalCount = pieceEls.length;
        const staggerStep = Math.min(0.022, 0.22 / Math.max(1, totalCount - 1));
        gsap.killTweensOf(pieceEls);
        gsap.fromTo(
          pieceEls,
          { y: -20, opacity: 0, scale: 0.72 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.36,
            stagger: staggerStep,
            ease: "power2.out",
            clearProps: "transform,opacity",
          }
        );
      }
    });

    prevToppingsRef.current = { ...customization.toppings };
  }, [hasContent, activeToppings, customization.toppings, prefersReduced]);

  const extrasTop = isMilkshake
    ? showMilkshakeCream
      ? 2
      : 18
    : Math.max(9, apex - 4);
  const topScoop = layout[layout.length - 1];
  const cherryPos = isSundae && topScoop
    ? {
      left: `${topScoop[0] + topScoop[2] * 0.5 - 5.5}%`,
      top: `${Math.max(4, topScoop[1] - 5.5)}%`,
    }
    : isMilkshake
      ? {
        left: "43.5%",
        top: showMilkshakeCream ? "-2.5%" : "13%",
      }
      : {
        left: "44.5%",
        top: `${extrasTop - 5}%`,
      };
  const waferPos = isSundae && layout.length > 0
    ? (() => {
      const rightScoop = layout.length >= 2 ? layout[1] : layout[0];
      return {
        left: `${rightScoop[0] + rightScoop[2] * 0.52}%`,
        top: `${Math.max(4, rightScoop[1] - 12)}%`,
        rot: 30,
      };
    })()
    : isMilkshake
      ? {
        left: "38%",
        top: showMilkshakeCream ? "-12%" : "-3%",
        rot: -25,
      }
      : {
        left: "48%",
        top: `${apex - 3}%`,
        rot: 10,
      };

  const stageSizeClass =
    categoryId === "waffle-bowls"
      ? "aspect-square w-[min(86vw,350px)] sm:w-[420px] lg:w-[min(36vw,520px)]"
      : "aspect-square w-[min(82vw,340px)] sm:w-[400px] lg:h-[min(82%,560px)] lg:w-auto";

  return (
    <div
      ref={stageRef}
      data-testid="layered-dessert-preview"
      className="relative flex h-full w-full items-center justify-center select-none"
    >
      {/* Warm Vanilla Radial Studio Spotlight Behind Dessert */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[88%] w-[94%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(ellipse closest-side, rgba(255,250,234,0.92) 0%, rgba(255,245,221,0.45) 56%, transparent 94%)",
        }}
      />

      <div className={`relative ${stageSizeClass}`}>
        {/* Softer Secondary Ambient Shadow + Tight Contact Shadow (3-5px beneath base) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute blur-[20px]"
          style={{
            inset: profile.shadowInset,
            transform: "scaleX(1.24) scaleY(1.3)",
            background:
              "radial-gradient(ellipse closest-side, rgba(62, 24, 12, 0.16) 0%, rgba(62, 24, 12, 0.06) 58%, transparent 94%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute blur-[6px]"
          style={{
            inset: profile.shadowInset,
            transform: "scaleX(0.84) scaleY(0.75)",
            background:
              "radial-gradient(ellipse closest-side, rgba(48, 18, 10, 0.36) 0%, rgba(48, 18, 10, 0.14) 56%, transparent 92%)",
          }}
        />

        {/* Layer 1: Empty Rear Container (Non-Milkshake) */}
        {!isMilkshake && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={baseUrl}
            alt={baseLabel}
            decoding="sync"
            draggable={false}
            style={{
              left: `${profile.baseBox.left}%`,
              top: `${profile.baseBox.top}%`,
              width: `${profile.baseBox.width}%`,
            }}
            className="pointer-events-none absolute h-auto"
          />
        )}

        {/* Milkshake: Direct Empty / Complete Filled Glass with Subtle 200ms Opacity Crossfade */}
        {isMilkshake && (
          <MilkshakeLayer
            profile={profile}
            baseLabel={baseLabel}
            hasContent={hasContent}
            milkshakeShake={milkshakeShake}
            showMilkshakeCream={showMilkshakeCream}
            showStraw={showStraw}
            strawRef={strawRef}
          />
        )}

        {/* Layer 2 & 3: Ice Cream Scoops + Conformant Sauce (Clipped to Base Opening) */}
        {!isMilkshake && (
          <ScoopLayer
            categoryId={categoryId}
            profile={profile}
            scoops={scoops}
            layout={layout}
            isSundae={isSundae}
            prefersReduced={prefersReduced}
            showSauce={showSauce}
            sauceUrl={sauceOption?.url}
            scoopRefs={scoopRefs}
            sauceRefs={sauceRefs}
          />
        )}

        {/* Layer 4: Foreground Container Rim & Crystal Glass Reflections */}
        {!isMilkshake && isSundae ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={baseUrl}
              alt=""
              aria-hidden="true"
              decoding="sync"
              draggable={false}
              style={{
                left: `${profile.baseBox.left}%`,
                top: `${profile.baseBox.top}%`,
                width: `${profile.baseBox.width}%`,
                clipPath: profile.baseFrontClipPath,
              }}
              className="pointer-events-none absolute z-20 h-auto"
            />
            {/* Contour-matched fluted glass rim & specular rib highlights */}
            <svg
              viewBox="0 0 100 100"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[21] h-full w-full opacity-45 mix-blend-screen"
            >
              <path
                d="M24 52 C34 57 66 57 76 52"
                stroke="#FFFFFF"
                strokeWidth="0.9"
                strokeLinecap="round"
              />
              <path
                d="M28 55 C31 63 36 67 42 69"
                stroke="#FFFFFF"
                strokeWidth="0.7"
                strokeLinecap="round"
                opacity="0.7"
              />
              <path
                d="M72 55 C69 63 64 67 58 69"
                stroke="#FFFFFF"
                strokeWidth="0.7"
                strokeLinecap="round"
                opacity="0.5"
              />
            </svg>
          </>
        ) : (
          !isMilkshake && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={baseUrl}
              alt=""
              aria-hidden="true"
              decoding="sync"
              draggable={false}
              style={{
                left: `${profile.baseBox.left}%`,
                top: `${profile.baseBox.top}%`,
                width: `${profile.baseBox.width}%`,
                clipPath: profile.baseFrontClipPath,
              }}
              className="pointer-events-none absolute z-20 h-auto"
            />
          )
        )}

        {/* Layer 6: Individual Distributed Toppings Across All Dessert Categories */}
        <ToppingLayer
          activeToppings={activeToppings}
          scoopLayout={
            isMilkshake
              ? showMilkshakeCream
                ? [[29, 3, 40]]
                : [[34, 16, 32]]
              : layout.slice(0, scoops.length)
          }
          isCone={categoryId === "cones"}
          isMilkshake={isMilkshake}
        />

        {/* Layer 5 & 7: Chocolate Wafer & Cherry */}
        <GarnishLayer
          showWafer={showWafer}
          showCherry={showCherry}
          isMilkshake={isMilkshake}
          showMilkshakeCream={showMilkshakeCream}
          waferPos={waferPos}
          cherryPos={cherryPos}
          waferRef={waferRef}
          cherryRef={cherryRef}
        />
      </div>
    </div>
  );
}
