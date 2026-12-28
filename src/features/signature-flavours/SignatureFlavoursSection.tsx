"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { SIGNATURE_FLAVOURS, type SignatureFlavour } from "@/data/flavours";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "@/features/signature-flavours/SignatureFlavours.module.css";

const MELT_MASK_SVG = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 100" preserveAspectRatio="none"><path fill="#fff" d="M0,48 C95,48 135,18 225,18 C310,18 355,66 445,66 C535,66 575,26 675,26 C775,26 825,78 920,78 C1015,78 1065,20 1175,20 C1275,20 1345,58 1440,42 L1440,100 L0,100 Z"/></svg>`
);

function getSpotlightGradient(flavour: SignatureFlavour): string {
  const [c0, c1, c2, c3] = flavour.lighting.vignette;
  return `radial-gradient(ellipse at 50% 52%, ${c0} 0%, ${c1} 35%, ${c2} 65%, ${c3} 100%)`;
}

async function preloadAndDecode(src: string): Promise<void> {
  if (typeof window === "undefined") return;
  await new Promise<void>((resolve) => {
    const img = new window.Image();
    img.src = src;
    if (img.complete) {
      if (typeof img.decode === "function") {
        img.decode().then(() => resolve()).catch(() => resolve());
      } else {
        resolve();
      }
      return;
    }
    img.onload = () => {
      if (typeof img.decode === "function") {
        img.decode().then(() => resolve()).catch(() => resolve());
      } else {
        resolve();
      }
    };
    img.onerror = () => resolve();
  });
}

/**
 * Section 02 — Signature Flavours.
 * Centered spotlight carousel matching approved-reference.png with:
 * - Organic melting SVG top transition from Hero
 * - Dual-layer radial spotlight crossfade
 * - Staggered floating ingredients & pointer parallax
 * - Pre-decoded slide transitions with stale-load protection
 */
export function SignatureFlavoursSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgLayerARef = useRef<HTMLDivElement | null>(null);
  const bgLayerBRef = useRef<HTMLDivElement | null>(null);
  const activeBgLayerRef = useRef<"A" | "B">("A");
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const groupRef = useRef<HTMLDivElement | null>(null);
  const prevSideRef = useRef<HTMLDivElement | null>(null);
  const nextSideRef = useRef<HTMLDivElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const footerTextRef = useRef<HTMLParagraphElement | null>(null);
  const exploreBtnRef = useRef<HTMLButtonElement | null>(null);

  const ticketRef = useRef(0);
  const requestIndexRef = useRef(0);
  const activeIndexRef = useRef(0);
  const pointerStartXRef = useRef<number | null>(null);

  const prefersReduced = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const totalCount = SIGNATURE_FLAVOURS.length;
  const activeFlavour = SIGNATURE_FLAVOURS[activeIndex];
  const prevFlavour = SIGNATURE_FLAVOURS[(activeIndex - 1 + totalCount) % totalCount];
  const nextFlavour = SIGNATURE_FLAVOURS[(activeIndex + 1) % totalCount];

  // Fit oversized title dynamically so it never clips on any viewport
  const fitTitle = useCallback(() => {
    const h = titleRef.current;
    const section = sectionRef.current;
    if (!h || !section) return;
    h.style.fontSize = "";
    let fs = parseFloat(getComputedStyle(h).fontSize);
    const maxW = window.innerWidth * 0.94;
    const maxH = section.clientHeight * 0.22;
    while ((h.scrollWidth > maxW || h.offsetHeight > maxH) && fs > 22) {
      fs -= 2;
      h.style.fontSize = `${fs}px`;
    }
  }, []);

  useEffect(() => {
    fitTitle();
    window.addEventListener("resize", fitTitle, { passive: true });
    return () => window.removeEventListener("resize", fitTitle);
  }, [fitTitle, activeIndex]);

  // Preload adjacent slides when activeIndex changes
  useEffect(() => {
    const targets = [
      prevFlavour.scoop,
      nextFlavour.scoop,
      ...prevFlavour.ingredients.map((i) => i.src),
      ...nextFlavour.ingredients.map((i) => i.src),
    ];
    targets.forEach((src) => {
      void preloadAndDecode(src);
    });
  }, [prevFlavour, nextFlavour]);

  // Pause CSS animations when section is offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.06 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Gentle scroll reveal on the melting top edge (preserving existing curved transition)
  useIsomorphicLayoutEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReduced) return;

    ensureGsapRegistered();
    const ctx = gsap.context(() => {
      const meltBg = el.querySelector<HTMLElement>("[data-sf-melt-bg]");
      if (meltBg) {
        gsap.fromTo(
          meltBg,
          { y: 12 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "top 68%",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [prefersReduced]);

  // Immediate flavour selection when triggered from Hero CTA ("Taste the drop")
  useEffect(() => {
    const onSelectEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ id?: string }>).detail;
      if (!detail?.id) return;
      const targetIdx = SIGNATURE_FLAVOURS.findIndex((f) => f.id === detail.id);
      if (targetIdx === -1) return;

      const targetFlavour = SIGNATURE_FLAVOURS[targetIdx];
      ticketRef.current += 1;
      requestIndexRef.current = targetIdx;
      activeIndexRef.current = targetIdx;
      setActiveIndex(targetIdx);
      setIsDetailOpen(false);

      const activeLayer =
        activeBgLayerRef.current === "A" ? bgLayerARef.current : bgLayerBRef.current;
      const inactiveLayer =
        activeBgLayerRef.current === "A" ? bgLayerBRef.current : bgLayerARef.current;
      if (activeLayer) {
        activeLayer.style.background = getSpotlightGradient(targetFlavour);
        activeLayer.style.opacity = "1";
      }
      if (inactiveLayer) {
        inactiveLayer.style.opacity = "0";
      }
    };

    window.addEventListener("br:select-signature-flavour", onSelectEvent);
    return () => {
      window.removeEventListener("br:select-signature-flavour", onSelectEvent);
    };
  }, []);

  // Close tasting note on Escape
  useEffect(() => {
    if (!isDetailOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsDetailOpen(false);
        exploreBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDetailOpen]);

  // Subtle pointer parallax on the 5:3 art group (nested wrapper so float animation is untouched)
  const handleScenePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !isInView || !parallaxRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    gsap.to(parallaxRef.current, {
      x: nx * 10,
      y: ny * 7,
      duration: 0.45,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleScenePointerLeave = () => {
    if (!parallaxRef.current) return;
    gsap.to(parallaxRef.current, {
      x: 0,
      y: 0,
      duration: 0.55,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const selectFlavour = useCallback(
    async (targetIndex: number, directionHint?: number) => {
      const normalized = ((targetIndex % totalCount) + totalCount) % totalCount;
      const ticket = ++ticketRef.current;
      requestIndexRef.current = normalized;

      const currentIdx = activeIndexRef.current;
      if (normalized === currentIdx) return;

      const dir =
        directionHint ??
        (normalized > currentIdx ||
        (currentIdx === totalCount - 1 && normalized === 0)
          ? 1
          : -1);

      const next = SIGNATURE_FLAVOURS[normalized];
      const nextNext = SIGNATURE_FLAVOURS[(normalized + 1) % totalCount];
      const nextPrev = SIGNATURE_FLAVOURS[(normalized - 1 + totalCount) % totalCount];

      // Block transition ONLY on the active incoming scoop; preload neighbours & ingredients in background
      await preloadAndDecode(next.scoop);
      if (ticket !== ticketRef.current) return;

      [
        nextPrev.scoop,
        nextNext.scoop,
        ...next.ingredients.map((ing) => ing.src),
      ].forEach((p) => {
        void preloadAndDecode(p);
      });

      activeIndexRef.current = normalized;
      setActiveIndex(normalized);
      setIsDetailOpen(false);

      // Crossfade spotlight & background colour
      const incomingBg =
        activeBgLayerRef.current === "A" ? bgLayerBRef.current : bgLayerARef.current;
      const outgoingBg =
        activeBgLayerRef.current === "A" ? bgLayerARef.current : bgLayerBRef.current;
        if (incomingBg && outgoingBg) {
        incomingBg.style.background = getSpotlightGradient(next);
        if (prefersReduced) {
          incomingBg.style.opacity = "1";
          outgoingBg.style.opacity = "0";
        } else {
          gsap.to(incomingBg, { opacity: 1, duration: 0.65, ease: "power2.inOut" });
          gsap.to(outgoingBg, { opacity: 0, duration: 0.65, ease: "power2.inOut" });
        }
        activeBgLayerRef.current = activeBgLayerRef.current === "A" ? "B" : "A";
      }

      if (!prefersReduced) {
        // Incoming central scoop moves from side to center (~650ms)
        if (groupRef.current) {
          gsap.fromTo(
            groupRef.current,
            {
              x: `${dir * 30}vw`,
              rotation: dir * 11,
              scale: 0.8,
              opacity: 0.2,
            },
            {
              x: 0,
              rotation: 0,
              scale: 1,
              opacity: 1,
              duration: 0.65,
              ease: "cubic-bezier(0.18, 0.8, 0.22, 1)",
              clearProps: "x,rotation,scale,opacity",
            }
          );
        }

        // Staggered ingredient entrance
        const bits = groupRef.current?.querySelectorAll<HTMLElement>("[data-sf-bit]");
        if (bits?.length) {
          gsap.fromTo(
            bits,
            { scale: 0.72, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.5,
              stagger: 0.035,
              ease: "power3.out",
              clearProps: "scale,opacity",
            }
          );
        }

        // Subtle crossfade on title, side scoops, and description
        const fadeTargets = [
          titleRef.current,
          prevSideRef.current,
          nextSideRef.current,
          footerTextRef.current,
        ].filter(Boolean);
        if (fadeTargets.length) {
          gsap.fromTo(
            fadeTargets,
            { opacity: 0.18 },
            { opacity: 1, duration: 0.48, ease: "power2.out", clearProps: "opacity" }
          );
        }
      }
    },
    [prefersReduced, totalCount]
  );

  const handleScenePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    pointerStartXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleScenePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    const dx = pointerStartXRef.current - e.clientX;
    pointerStartXRef.current = null;
    if (Math.abs(dx) > 40) {
      const dir = Math.sign(dx);
      void selectFlavour(requestIndexRef.current + dir, dir);
    }
  };

  const handleSceneKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      void selectFlavour(requestIndexRef.current - 1, -1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      void selectFlavour(requestIndexRef.current + 1, 1);
    }
  };

  const formattedIndex = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(totalCount).padStart(2, "0");

  return (
    <section
      id="signature-flavours"
      ref={sectionRef}
      tabIndex={0}
      aria-label="Signature flavours carousel"
      onKeyDown={handleSceneKeyDown}
      style={
        {
          "--sf-accent": activeFlavour.highlight,
          "--sf-base": activeFlavour.base,
        } as React.CSSProperties
      }
      className={`relative isolate z-20 -mt-[16px] w-full overflow-x-clip pt-[16px] text-[#fff3d4] focus-visible:outline-none lg:-mt-[26px] lg:pt-[26px] ${
        !isInView ? styles.paused : ""
      }`}
    >
      {/* Extended Hero Navy Backing Behind the Melting Wave (Starts at Hero Bottom Edge) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[16px] h-[96px] bg-[var(--hero-deep-navy)] lg:top-[26px]"
      />

      {/* Masked Dual-Layer Radial Spotlight Background */}
      <div
        data-sf-melt-bg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={{
          WebkitMaskImage: `url("data:image/svg+xml,${MELT_MASK_SVG}"), linear-gradient(#fff, #fff)`,
          maskImage: `url("data:image/svg+xml,${MELT_MASK_SVG}"), linear-gradient(#fff, #fff)`,
          WebkitMaskSize: "100% 92px, 100% calc(100% - 90px)",
          maskSize: "100% 92px, 100% calc(100% - 90px)",
          WebkitMaskPosition: "top center, 0 90px",
          maskPosition: "top center, 0 90px",
          WebkitMaskRepeat: "no-repeat, no-repeat",
          maskRepeat: "no-repeat, no-repeat",
        }}
      >
        <div
          ref={bgLayerARef}
          className="absolute inset-0"
          style={{
            background: getSpotlightGradient(SIGNATURE_FLAVOURS[0]),
            opacity: 1,
          }}
        />
        <div
          ref={bgLayerBRef}
          className="absolute inset-0"
          style={{
            background: getSpotlightGradient(SIGNATURE_FLAVOURS[0]),
            opacity: 0,
          }}
        />
      </div>

      {/* Screen-reader live announcement */}
      <div className="sr-only" aria-live="polite">
        {`Showing ${activeFlavour.fullName}, flavour ${activeIndex + 1} of ${totalCount}`}
      </div>

      {/* Stage Grid */}
      <div className={`relative z-20 mx-auto w-full ${styles.stageRoot}`}>
        {/* 1. Eyebrow with Two Pink Rules */}
        <header className={`font-sans ${styles.eyebrow}`}>
          <span>SIGNATURE FLAVOURS</span>
        </header>

        {/* 2. Oversized Rounded Display Title + Handwritten Accent & Underline */}
        <h2 ref={titleRef} className={`font-hero ${styles.title}`}>
          <span className={styles.titleMain}>{activeFlavour.title}</span>
          {activeFlavour.accent ? (
            <em
              className={`font-script font-bold ${styles.titleAccent}`}
              style={{ color: activeFlavour.highlight }}
            >
              {activeFlavour.accent}
            </em>
          ) : null}
        </h2>

        {/* 3. Interactive Scoop Scene */}
        <div
          className={styles.scene}
          onPointerDown={handleScenePointerDown}
          onPointerUp={handleScenePointerUp}
          onPointerCancel={() => {
            pointerStartXRef.current = null;
          }}
          onPointerMove={handleScenePointerMove}
          onPointerLeave={handleScenePointerLeave}
        >
          {/* Circular Left / Right Arrows */}
          <button
            type="button"
            aria-label="Previous flavour"
            onClick={() => void selectFlavour(requestIndexRef.current - 1, -1)}
            className={`${styles.navBtn} ${styles.navPrev}`}
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next flavour"
            onClick={() => void selectFlavour(requestIndexRef.current + 1, 1)}
            className={`${styles.navBtn} ${styles.navNext}`}
          >
            <ArrowRight className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
          </button>

          {/* Partially Cropped Neighbouring Transparent Scoops */}
          <div
            ref={prevSideRef}
            role="button"
            tabIndex={0}
            aria-label={`Select ${prevFlavour.fullName}`}
            onClick={() => void selectFlavour(requestIndexRef.current - 1, -1)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                void selectFlavour(requestIndexRef.current - 1, -1);
              }
            }}
            className={`${styles.sideScoop} ${styles.sidePrev}`}
          >
            <Image
              src={prevFlavour.scoop}
              alt=""
              fill
              quality={95}
              sizes="(max-width: 767px) 32vw, (max-width: 900px) 36vw, 27vw"
              className="pointer-events-none object-contain"
              style={{
                transform: `translate(${prevFlavour.scoopOffset?.x ?? 0}%, ${
                  prevFlavour.scoopOffset?.y ?? 0
                }%) scale(${prevFlavour.scoopScale ?? 1})`,
              }}
            />
          </div>

          <div
            ref={nextSideRef}
            role="button"
            tabIndex={0}
            aria-label={`Select ${nextFlavour.fullName}`}
            onClick={() => void selectFlavour(requestIndexRef.current + 1, 1)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                void selectFlavour(requestIndexRef.current + 1, 1);
              }
            }}
            className={`${styles.sideScoop} ${styles.sideNext}`}
          >
            <Image
              src={nextFlavour.scoop}
              alt=""
              fill
              quality={95}
              sizes="(max-width: 767px) 32vw, (max-width: 900px) 36vw, 27vw"
              className="pointer-events-none object-contain"
              style={{
                transform: `translate(${nextFlavour.scoopOffset?.x ?? 0}%, ${
                  nextFlavour.scoopOffset?.y ?? 0
                }%) scale(${nextFlavour.scoopScale ?? 1})`,
              }}
            />
          </div>

          {/* 5:3 Central Art Group (Scoop + Ground Shadow + 7 Ingredients + SVG Splash Accents) */}
          <div ref={groupRef} className={styles.artGroup}>
            <div ref={parallaxRef} className="relative h-full w-full will-change-transform">
              {/* Central Scoop + Relative Studio Lighting & Shadow Layers (Layers 1–5) */}
              <div className={styles.scoopFloat}>
                {/* Layer 1: Strong Backlight Behind Scoop */}
                <div
                  aria-hidden="true"
                  className={styles.scoopBacklight}
                  style={{
                    background: `radial-gradient(ellipse closest-side, ${activeFlavour.lighting.backlight[0]} 0%, ${activeFlavour.lighting.backlight[1]} 36%, ${activeFlavour.lighting.backlight[2]} 58%, ${activeFlavour.lighting.backlight[3]} 76%, transparent 98%)`,
                  }}
                />

                {/* Layer 2: Illuminated Studio Floor */}
                <div
                  aria-hidden="true"
                  className={styles.scoopFloorLight}
                  style={{
                    background: `radial-gradient(ellipse closest-side, ${activeFlavour.lighting.floor[0]} 0%, ${activeFlavour.lighting.floor[1]} 42%, ${activeFlavour.lighting.floor[2]} 72%, transparent 98%)`,
                  }}
                />

                {/* Layer 3: Wider Ambient Shadow */}
                <div
                  aria-hidden="true"
                  className={styles.scoopAmbientShadow}
                  style={{
                    background: `radial-gradient(ellipse closest-side, ${activeFlavour.lighting.shadow[1]} 0%, ${activeFlavour.lighting.shadow[2]} 54%, transparent 96%)`,
                  }}
                />

                {/* Layer 4: Realistic Contact Shadow */}
                <div
                  aria-hidden="true"
                  className={styles.scoopContactShadow}
                  style={{
                    background: `radial-gradient(ellipse closest-side, ${activeFlavour.lighting.shadow[0]} 0%, ${activeFlavour.lighting.shadow[1]} 42%, ${activeFlavour.lighting.shadow[2]} 74%, transparent 98%)`,
                  }}
                />

                {/* Layer 5: Ice Cream Scoop */}
                <div className={styles.scoopImgWrap}>
                  <Image
                    src={activeFlavour.scoop}
                    alt={`${activeFlavour.fullName} ice cream`}
                    fill
                    quality={95}
                    priority
                    sizes="(max-width: 900px) 52vw, 35vw"
                    className={`pointer-events-none object-contain ${styles.scoopImg}`}
                    style={{
                      transform: `translate(${activeFlavour.scoopOffset?.x ?? 0}%, ${
                        activeFlavour.scoopOffset?.y ?? 0
                      }%) scale(${activeFlavour.scoopScale ?? 1})`,
                    }}
                  />
                </div>
              </div>

              {/* 7 Independent Floating Ingredients */}
              {activeFlavour.ingredients.map((ing, idx) => (
                <div
                  key={`${activeFlavour.id}-${idx}`}
                  data-sf-bit
                  aria-hidden="true"
                  className={styles.bitPos}
                  style={{
                    left: `${ing.x}%`,
                    top: `${ing.y}%`,
                    width: `${ing.width}%`,
                    aspectRatio: "1 / 1",
                    rotate: `${ing.rotation}deg`,
                  }}
                >
                  <div
                    className={`relative h-full w-full ${styles.bitFloat}`}
                    style={{ animationDelay: `${-idx * 0.63}s` }}
                  >
                    <Image
                      src={ing.src}
                      alt=""
                      fill
                      sizes="(max-width: 900px) 15vw, 10vw"
                      className={`pointer-events-none object-contain ${styles.ingredientImg}`}
                    />
                  </div>
                </div>
              ))}

              {/* Hand-Drawn Accent Marks */}
              <svg
                viewBox="0 0 100 60"
                fill="none"
                stroke={activeFlavour.highlight}
                strokeWidth="0.52"
                strokeLinecap="round"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 h-full w-full"
              >
                <path d="M16 12l2 1M18 9l1.6 2M86 35l2-1M87 37l2 .2" />
              </svg>
            </div>
          </div>
        </div>

        {/* 4. Description, Explore Flavour Pill & Seven Indicators */}
        <footer className={styles.footerArea}>
          <p ref={footerTextRef} className={`font-sans ${styles.desc}`}>
            {isDetailOpen ? activeFlavour.tastingNote : activeFlavour.description}
          </p>

          <button
            ref={exploreBtnRef}
            type="button"
            aria-expanded={isDetailOpen}
            onClick={() => setIsDetailOpen((prev) => !prev)}
            className={`font-sans ${styles.exploreBtn}`}
          >
            <span>{isDetailOpen ? "Close note" : "Explore flavour"}</span>
            {isDetailOpen ? (
              <X className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            ) : (
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            )}
          </button>

          <div className={`font-sans ${styles.pagesRow}`}>
            <div role="tablist" aria-label="Choose signature flavour" className="flex items-center">
              {SIGNATURE_FLAVOURS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-current={idx === activeIndex ? "true" : undefined}
                  aria-label={`Select ${item.fullName}`}
                  onClick={() =>
                    void selectFlavour(idx, idx > activeIndex ? 1 : -1)
                  }
                  className={styles.dotBtn}
                />
              ))}
            </div>
            <span className="ml-3.5 tabular-nums text-[#fff3d4]/90">
              {formattedIndex} / {formattedTotal}
            </span>
          </div>
        </footer>
      </div>
    </section>
  );
}
