"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  MOBILE_STORY_PLACEMENTS,
  STORY_PHOTOS,
  STORY_PHOTO_BY_ID,
  type StoryPhotoId,
} from "@/data/gallery";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  BASE_ANGULAR_SPEED,
  easeOutCubic,
  ENTRANCE_DURATION,
  lerp,
  SPATIAL_CONFIGS,
  type SpatialOrbitConfig,
} from "@/features/our-story/galleryConfig";

/**
 * Section 07 — Our Story ("Happiness since 1945.").
 * Interactive spatial orbit gallery powered by a viewport-aware rAF engine:
 * - One-time emergence from behind the dominant central strawberry cone
 * - Gentle continuous resting orbit + scroll-velocity angular momentum
 * - Depth-driven scale, opacity, stacking order, and pointer parallax
 * - Independent hover enlargement & focus without scroll locking
 */
export function OurStorySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const desktopStageRef = useRef<HTMLDivElement | null>(null);
  const mobileStageRef = useRef<HTMLDivElement | null>(null);
  const hasEnteredRef = useRef(false);
  const prefersReduced = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const isDesktopQuery = window.matchMedia("(min-width: 768px)");

    interface ItemRuntime {
      el: HTMLElement;
      hoverEl: HTMLElement | null;
      id: StoryPhotoId;
      isHero: boolean;
      spec: SpatialOrbitConfig | null;
      angle: number;
      currentOpacity: number;
      currentHoverScale: number;
      mobileBaseAngle: number;
      mobileScale: number;
    }

    const buildItems = (stage: HTMLElement, isDesktop: boolean): ItemRuntime[] => {
      const selector = isDesktop ? "[data-story-item]" : "[data-mobile-story-item]";
      const nodes = Array.from(stage.querySelectorAll<HTMLElement>(selector));
      return nodes.map((el, idx) => {
        const id = (el.dataset.storyId as StoryPhotoId) || "hero";
        const isHero = id === "hero";
        const spec = isHero ? null : SPATIAL_CONFIGS[id];
        const mobileBaseAngle = (((idx - 1) * 58 - 108) * Math.PI) / 180;
        const hoverEl = el.querySelector<HTMLElement>("[data-orbit-hover]");
        return {
          el,
          hoverEl,
          id,
          isHero,
          spec,
          angle: spec ? (spec.baseAngleDeg * Math.PI) / 180 : 0,
          currentOpacity: prefersReduced ? (spec ? spec.baseOpacity : 1) : 0,
          currentHoverScale: 1,
          mobileBaseAngle,
          mobileScale: 0.94 + (idx % 3) * 0.05,
        };
      });
    };

    let activeStage = isDesktopQuery.matches
      ? desktopStageRef.current
      : mobileStageRef.current;
    let isDesktop = isDesktopQuery.matches;
    let items: ItemRuntime[] = activeStage ? buildItems(activeStage, isDesktop) : [];

    // Cache viewport & stage dimensions to prevent forced layout reads per frame
    let cachedVw = window.innerWidth || 1440;
    let cachedVh = window.innerHeight || 900;
    let cachedStageW = activeStage?.clientWidth || (isDesktop ? 1200 : 360);
    let cachedStageH = activeStage?.clientHeight || (isDesktop ? 640 : 410);
    const updateDims = () => {
      cachedVw = window.innerWidth || 1440;
      cachedVh = window.innerHeight || 900;
      cachedStageW = activeStage?.clientWidth || (isDesktop ? 1200 : 360);
      cachedStageH = activeStage?.clientHeight || (isDesktop ? 640 : 410);
    };

    let hoveredId: StoryPhotoId | null = null;
    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerX = 0;
    let pointerY = 0;

    let lastScrollY = window.scrollY || 0;
    let scrollMomentum = 0;
    let isInView = false;
    let entranceStartTime: number | null = hasEnteredRef.current ? -10000 : null;
    let heroEntranceProgress = hasEnteredRef.current || prefersReduced ? 1 : 0;
    let rafId: number | null = null;
    let lastFrameTime = performance.now();

    const applyInitialStates = () => {
      if (prefersReduced) {
        hasEnteredRef.current = true;
        heroEntranceProgress = 1;
      }
      renderFrame(0, true);
    };

    const renderFrame = (dt: number, forceStatic = false) => {
      if (!activeStage || items.length === 0) return;

      const now = performance.now();
      const vw = cachedVw;
      const vh = cachedVh;
      const stageW = cachedStageW;
      const stageH = cachedStageH;
      const isTablet = isDesktop && vw < 1024;
      const tabletClamp = isTablet ? 0.82 : 1;

      const maxRadiusX = isDesktop
        ? Math.max(260, Math.min(vw * 0.435, stageW * 0.48))
        : stageW * 0.345;
      const maxRadiusY = isDesktop
        ? Math.max(155, stageH * 0.37)
        : stageH * 0.34;

      // Frame-rate-independent damping for pointer parallax & scroll momentum
      const pointerDamp = forceStatic ? 1 : 1 - Math.exp(-dt * 6);
      pointerX = lerp(pointerX, pointerTargetX, pointerDamp);
      pointerY = lerp(pointerY, pointerTargetY, pointerDamp);

      if (!forceStatic && !prefersReduced) {
        const currentScrollY = window.scrollY || 0;
        const scrollDelta = currentScrollY - lastScrollY;
        lastScrollY = currentScrollY;

        if (Math.abs(scrollDelta) > 0.1) {
          // Scroll down -> forward angular impulse; Scroll up -> reverse angular impulse
          scrollMomentum += scrollDelta * 0.0042;
          scrollMomentum = Math.max(-1.65, Math.min(1.65, scrollMomentum));
        }
        // Exponential decay back toward gentle resting orbit
        scrollMomentum *= Math.exp(-dt * 3.6);
        if (Math.abs(scrollMomentum) < 0.0005) scrollMomentum = 0;
      }

      // Entrance progression (central cone first, then staggered outward emergence)
      let elapsedSinceEntrance = 10;
      if (prefersReduced || hasEnteredRef.current) {
        heroEntranceProgress = 1;
      } else if (entranceStartTime !== null) {
        elapsedSinceEntrance = (now - entranceStartTime) / 1000;
        heroEntranceProgress = easeOutCubic(elapsedSinceEntrance / 0.55);
        if (elapsedSinceEntrance >= 1.35) {
          hasEnteredRef.current = true;
        }
      } else {
        heroEntranceProgress = 0;
      }

      const anyHovered = hoveredId !== null;
      const opacityDamp = forceStatic ? 1 : 1 - Math.exp(-dt * 9);
      const scaleDamp = forceStatic ? 1 : 1 - Math.exp(-dt * 11);

      items.forEach((item, idx) => {
        const isItemHovered = hoveredId === item.id;
        const targetHoverScale = isItemHovered ? 1.07 : 1;
        item.currentHoverScale = lerp(
          item.currentHoverScale,
          targetHoverScale,
          scaleDamp
        );

        if (item.hoverEl) {
          item.hoverEl.style.transform = `scale(${item.currentHoverScale.toFixed(4)})`;
        }

        if (item.isHero) {
          // Central strawberry cone: appears first, full opacity at rest, subtle parallax
          const heroScale = lerp(0.92, 1, heroEntranceProgress);
          const heroParallaxX = pointerX * (isDesktop ? 5 : 2.5);
          const heroParallaxY = pointerY * (isDesktop ? 4 : 2);
          const targetHeroOpacity = anyHovered
            ? isItemHovered
              ? 1
              : 0.3
            : heroEntranceProgress;

          item.currentOpacity = lerp(
            item.currentOpacity,
            targetHeroOpacity,
            opacityDamp
          );

          item.el.style.zIndex = isItemHovered ? "40" : "18";
          item.el.style.opacity = item.currentOpacity.toFixed(3);
          item.el.style.transform = `translate3d(calc(-50% + ${heroParallaxX.toFixed(
            2
          )}px), calc(-50% + ${heroParallaxY.toFixed(2)}px), 74px) scale(${heroScale.toFixed(
            4
          )})`;
          return;
        }

        if (isDesktop && item.spec) {
          const spec = item.spec;

          if (!forceStatic && !prefersReduced && entranceStartTime !== null) {
            const effectiveSpeed =
              (BASE_ANGULAR_SPEED + scrollMomentum * spec.scrollDepthMult) *
              spec.velocityMult;
            item.angle += effectiveSpeed * dt;
          }

          // Spatial depth along orbit (-120..+110)
          const liveDepth = spec.baseDepth + Math.sin(item.angle) * spec.depthSwing;
          const depthNorm = Math.max(0, Math.min(1, (liveDepth + 120) / 230));

          const rx = Math.min(maxRadiusX, (spec.radiusVw / 100) * vw * tabletClamp);
          const ry = Math.min(maxRadiusY, (spec.radiusVh / 100) * vh * tabletClamp);

          const targetX =
            rx * Math.cos(item.angle) + (spec.offsetXPct / 100) * stageW;
          const targetY =
            ry * Math.sin(item.angle) + (spec.offsetYPct / 100) * stageH;

          // Staggered emergence from behind the central cone
          let itemEntrance = 1;
          if (!prefersReduced && !hasEnteredRef.current) {
            if (entranceStartTime === null) {
              itemEntrance = 0;
            } else {
              const t =
                (elapsedSinceEntrance - spec.entranceDelay) / ENTRANCE_DURATION;
              itemEntrance = easeOutCubic(t);
            }
          }

          const parallaxAmpX = 8 + depthNorm * 18;
          const parallaxAmpY = 6 + depthNorm * 14;
          const x = targetX * itemEntrance + pointerX * parallaxAmpX * itemEntrance;
          const y = targetY * itemEntrance + pointerY * parallaxAmpY * itemEntrance;

          const depthScale = spec.baseScale * (0.93 + depthNorm * 0.14);
          const scale = lerp(0.45, depthScale, itemEntrance);
          // Keep Z strictly >= 2px in front of stage plane so negative-Z never blocks pointer hit-testing
          const z = lerp(2, 2 + depthNorm * 66, itemEntrance);

          // Resting opacity: 0.60 - 0.95 driven by depth; on hover: 1 for hovered, 0.20 - 0.30 for others
          const restingOpacity = Math.max(
            0.6,
            Math.min(0.95, spec.baseOpacity * (0.88 + depthNorm * 0.14))
          );
          const dimOpacity = 0.2 + depthNorm * 0.1;
          const targetOpacity =
            itemEntrance === 0
              ? 0
              : anyHovered
              ? isItemHovered
                ? 1
                : dimOpacity * itemEntrance
              : restingOpacity * itemEntrance;

          item.currentOpacity = lerp(
            item.currentOpacity,
            targetOpacity,
            opacityDamp
          );

          const zIndex = isItemHovered
            ? 40
            : itemEntrance < 0.35
            ? 2
            : Math.round(4 + depthNorm * 12);

          item.el.style.zIndex = String(zIndex);
          item.el.style.opacity = item.currentOpacity.toFixed(3);
          item.el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(
            2
          )}px, ${z.toFixed(1)}px) scale(${scale.toFixed(4)})`;
        } else {
          // Mobile spatial orbit
          if (!forceStatic && !prefersReduced && entranceStartTime !== null) {
            const mobileSpeed =
              (BASE_ANGULAR_SPEED + scrollMomentum * 0.9) *
              (0.85 + (idx % 3) * 0.12);
            item.mobileBaseAngle += mobileSpeed * dt;
          }

          let itemEntrance = 1;
          if (!prefersReduced && !hasEnteredRef.current) {
            if (entranceStartTime === null) {
              itemEntrance = 0;
            } else {
              const t = (elapsedSinceEntrance - idx * 0.05) / 0.85;
              itemEntrance = easeOutCubic(t);
            }
          }

          const depthNorm = (Math.sin(item.mobileBaseAngle) + 1) * 0.5;
          const targetX = maxRadiusX * Math.cos(item.mobileBaseAngle);
          const targetY = maxRadiusY * Math.sin(item.mobileBaseAngle);

          const x = targetX * itemEntrance + pointerX * (4 + depthNorm * 6);
          const y = targetY * itemEntrance + pointerY * (3 + depthNorm * 5);
          const scale = lerp(
            0.48,
            item.mobileScale * (0.94 + depthNorm * 0.1),
            itemEntrance
          );

          const restingOpacity = 0.68 + depthNorm * 0.25;
          const targetOpacity =
            itemEntrance === 0
              ? 0
              : anyHovered
              ? isItemHovered
                ? 1
                : 0.22 + depthNorm * 0.08
              : restingOpacity * itemEntrance;

          item.currentOpacity = lerp(
            item.currentOpacity,
            targetOpacity,
            opacityDamp
          );

          item.el.style.zIndex = isItemHovered
            ? "40"
            : itemEntrance < 0.35
            ? "2"
            : String(Math.round(4 + depthNorm * 10));
          item.el.style.opacity = item.currentOpacity.toFixed(3);
          item.el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(
            2
          )}px, 0px) scale(${scale.toFixed(4)})`;
        }
      });
    };

    const tick = (now: number) => {
      if (!isInView) {
        rafId = null;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
      lastFrameTime = now;
      renderFrame(dt, false);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId !== null || !isInView) return;
      lastFrameTime = performance.now();
      lastScrollY = window.scrollY || 0;
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    // Hover & focus listeners on current stage
    const attachStageListeners = (stage: HTMLElement | null) => {
      if (!stage) return () => {};
      const cleanups: Array<() => void> = [];

      const onPointerMove = (e: PointerEvent) => {
        if (prefersReduced) return;
        const rect = stage.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        pointerTargetX = Math.max(
          -1,
          Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2)
        );
        pointerTargetY = Math.max(
          -1,
          Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2)
        );
      };

      const onPointerLeave = () => {
        pointerTargetX = 0;
        pointerTargetY = 0;
      };

      stage.addEventListener("pointermove", onPointerMove, { passive: true });
      stage.addEventListener("pointerleave", onPointerLeave, { passive: true });
      cleanups.push(() => {
        stage.removeEventListener("pointermove", onPointerMove);
        stage.removeEventListener("pointerleave", onPointerLeave);
      });

      const selector = isDesktop ? "[data-story-item]" : "[data-mobile-story-item]";
      const stageItems = Array.from(stage.querySelectorAll<HTMLElement>(selector));
      stageItems.forEach((node) => {
        const id = node.dataset.storyId as StoryPhotoId | undefined;
        if (!id) return;
        const onEnter = () => {
          hoveredId = id;
          if (prefersReduced) renderFrame(0, true);
        };
        const onLeave = () => {
          if (hoveredId === id) hoveredId = null;
          if (prefersReduced) renderFrame(0, true);
        };
        node.addEventListener("pointerenter", onEnter);
        node.addEventListener("pointerleave", onLeave);
        node.addEventListener("focusin", onEnter);
        node.addEventListener("focusout", onLeave);
        cleanups.push(() => {
          node.removeEventListener("pointerenter", onEnter);
          node.removeEventListener("pointerleave", onLeave);
          node.removeEventListener("focusin", onEnter);
          node.removeEventListener("focusout", onLeave);
        });
      });

      return () => cleanups.forEach((fn) => fn());
    };

    let cleanupStageListeners = attachStageListeners(activeStage);
    applyInitialStates();

    const onBreakpointChange = () => {
      cleanupStageListeners();
      isDesktop = isDesktopQuery.matches;
      activeStage = isDesktop ? desktopStageRef.current : mobileStageRef.current;
      items = activeStage ? buildItems(activeStage, isDesktop) : [];
      hoveredId = null;
      updateDims();
      cleanupStageListeners = attachStageListeners(activeStage);
      renderFrame(0, true);
    };

    const stageRo = new ResizeObserver(updateDims);
    if (desktopStageRef.current) stageRo.observe(desktopStageRef.current);
    if (mobileStageRef.current) stageRo.observe(mobileStageRef.current);
    window.addEventListener("resize", updateDims, { passive: true });

    isDesktopQuery.addEventListener("change", onBreakpointChange);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isInView = entry.isIntersecting;
        if (isInView && !document.hidden) {
          if (!hasEnteredRef.current && entranceStartTime === null) {
            entranceStartTime = performance.now();
          }
          if (!prefersReduced) {
            startLoop();
          } else {
            renderFrame(0, true);
          }
        } else {
          stopLoop();
        }
      },
      { threshold: 0.15 }
    );

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (isInView && !prefersReduced) {
        startLoop();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    observer.observe(section);

    return () => {
      stopLoop();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", updateDims);
      stageRo.disconnect();
      observer.disconnect();
      cleanupStageListeners();
      isDesktopQuery.removeEventListener("change", onBreakpointChange);
    };
  }, [prefersReduced]);

  const heroPhoto = STORY_PHOTO_BY_ID.get("hero");

  return (
    <section
      id="our-story"
      ref={sectionRef}
      aria-labelledby="our-story-heading"
      className="relative isolate w-full overflow-x-clip bg-[#FFF9F4] text-[#071638]"
    >
      {/* Desktop & Tablet: Interactive Spatial Orbit Stage */}
      <div className="mx-auto hidden w-full max-w-[1440px] flex-col justify-between px-5 pt-24 pb-8 sm:px-[4.5vw] md:flex">
        <div className="inline-flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.22em] text-[#071638] sm:text-[13px]">
          <span>OUR STORY</span>
          <span
            aria-hidden="true"
            className="inline-block h-[2px] w-7 rounded-full bg-[#FF087A]"
          />
        </div>

        <div className="translate-y-[68px]">
        <div
          ref={desktopStageRef}
          style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
          className="relative mx-auto my-6 h-[min(74svh,680px)] w-[min(86vw,1280px)] select-none"
        >
          {/* Stationary Dominant Central Strawberry Cone */}
          {heroPhoto && (
            <div
              data-story-item
              data-story-id="hero"
              tabIndex={0}
              style={{
                left: "50%",
                top: "50%",
                width: "21%",
                height: "52%",
                transform: "translate3d(-50%, -50%, 74px)",
                zIndex: 18,
              }}
              className="absolute cursor-pointer will-change-transform focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-4"
            >
              <div
                data-orbit-hover
                className="relative h-full w-full overflow-hidden rounded-[12px] shadow-[0_24px_56px_rgba(7,22,56,0.28)]"
              >
                <Image
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  fill
                  unoptimized
                  loading="eager"
                  sizes="300px"
                  style={{ objectPosition: heroPhoto.objectPosition }}
                  className="pointer-events-none object-cover"
                />
              </div>
            </div>
          )}

          {/* 10 Surrounding Upright Spatial Orbit Photos */}
          {STORY_PHOTOS.filter((p) => p.id !== "hero").map((photo) => {
            const spec = SPATIAL_CONFIGS[photo.id as Exclude<StoryPhotoId, "hero">];
            return (
              <div
                key={photo.id}
                data-story-item
                data-story-id={photo.id}
                tabIndex={0}
                style={{
                  left: "50%",
                  top: "50%",
                  width: `${spec.widthPct}%`,
                  height: `${spec.heightPct}%`,
                  marginLeft: `${-spec.widthPct / 2}%`,
                  marginTop: `${-spec.heightPct / 2}%`,
                  zIndex: 6,
                }}
                className="absolute cursor-pointer will-change-transform focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-4"
              >
                <div
                  data-orbit-hover
                  className="relative h-full w-full overflow-hidden rounded-[10px] shadow-[0_14px_34px_rgba(57,17,33,0.18)]"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    unoptimized
                    loading="eager"
                    sizes={`${Math.round((spec.widthPct / 100) * 1280)}px`}
                    style={{ objectPosition: photo.objectPosition }}
                    className="pointer-events-none object-cover"
                  />
                </div>
              </div>
            );
          })}
        </div>
        </div>
      </div>

      {/* Mobile Header + Spatial Orbit Stage */}
      <div className="mx-auto w-full max-w-[1440px] px-5 pt-10 sm:px-[4.5vw] md:hidden">
        <div className="inline-flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.22em] text-[#071638]">
          <span>OUR STORY</span>
          <span
            aria-hidden="true"
            className="inline-block h-[2px] w-7 rounded-full bg-[#FF087A]"
          />
        </div>

        <div className="translate-y-[40px]">
        <div
          ref={mobileStageRef}
          className="relative mx-auto mt-8 aspect-[360/410] w-[92vw] max-w-[430px] select-none"
        >
          {heroPhoto && (
            <div
              data-mobile-story-item
              data-story-id="hero"
              style={{
                left: "50%",
                top: "50%",
                width: "44%",
                height: "46%",
                transform: "translate3d(-50%, -50%, 0)",
                zIndex: 18,
              }}
              className="absolute will-change-transform"
            >
              <div
                data-orbit-hover
                className="relative h-full w-full overflow-hidden rounded-[10px] shadow-[0_18px_40px_rgba(7,22,56,0.24)]"
              >
                <Image
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  fill
                  unoptimized
                  loading="eager"
                  sizes="200px"
                  style={{ objectPosition: heroPhoto.objectPosition }}
                  className="pointer-events-none object-cover"
                />
              </div>
            </div>
          )}

          {MOBILE_STORY_PLACEMENTS.filter((s) => s.id !== "hero").map((slot) => {
            const photo = STORY_PHOTO_BY_ID.get(slot.id);
            if (!photo) return null;
            return (
              <div
                key={slot.id}
                data-mobile-story-item
                data-story-id={slot.id}
                style={{
                  left: "50%",
                  top: "50%",
                  width: `${slot.widthPct}%`,
                  height: `${slot.heightPct}%`,
                  marginLeft: `${-slot.widthPct / 2}%`,
                  marginTop: `${-slot.heightPct / 2}%`,
                  zIndex: slot.z,
                }}
                className="absolute will-change-transform"
              >
                <div
                  data-orbit-hover
                  className="relative h-full w-full overflow-hidden rounded-[9px] shadow-[0_10px_24px_rgba(57,17,33,0.16)]"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    unoptimized
                    loading="eager"
                    sizes={`${Math.round((slot.widthPct / 100) * 430)}px`}
                    style={{ objectPosition: photo.objectPosition }}
                    className="pointer-events-none object-cover"
                  />
                </div>
              </div>
            );
          })}
        </div>
        </div>
      </div>

      {/* Centered Headline & Short Historical Copy */}
      <div className="mx-auto max-w-[680px] px-5 pt-12 pb-20 text-center sm:pb-24 lg:pt-16 lg:pb-28">
        <h2
          id="our-story-heading"
          className="font-hero text-[clamp(36px,4.8vw,64px)] font-normal leading-[1.02] tracking-[-0.02em] text-[#071638]"
        >
          <span>Happiness </span>
          <span className="font-script text-[1.12em] font-bold text-[#FF087A]">
            since 1945.
          </span>
        </h2>

        <p className="mx-auto mt-4 max-w-[52ch] font-sans text-[16px] font-medium leading-relaxed text-[#071638]/80 sm:text-[18px]">
          Baskin-Robbins began in California in 1945. In 1953, the idea behind
          31 gave ice cream fans a delicious challenge — a different flavour
          for every day of the month.
        </p>

        <p className="mt-2.5 font-sans text-[12px] font-medium tracking-[0.04em] text-[#071638]/50">
          Illustrative imagery
        </p>
      </div>
    </section>
  );
}
