"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { scrollToSection } from "@/data/navigation";
import { getLenisInstance } from "@/lib/lenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "@/features/scoop-story/ScoopStory.module.css";

interface ConeStage {
  id: string;
  num: string;
  label: string;
  description: string;
  targetFrame: number;
  ariaLabel: string;
}

const STAGES: ConeStage[] = [
  {
    id: "cone",
    num: "01",
    label: "Cone",
    description: "Every great scoop starts with a little crunch.",
    targetFrame: 0,
    ariaLabel: "Empty waffle cone",
  },
  {
    id: "scoop",
    num: "02",
    label: "Scoop",
    description: "A generous scoop of creamy pistachio.",
    targetFrame: 72,
    ariaLabel: "Pistachio ice cream scoop on waffle cone",
  },
  {
    id: "drizzle",
    num: "03",
    label: "Drizzle",
    description: "A silky drizzle of rich dark chocolate.",
    targetFrame: 128,
    ariaLabel: "Rich dark chocolate drizzle over pistachio scoop",
  },
  {
    id: "crunch",
    num: "04",
    label: "Crunch",
    description: "A final sprinkle of roasted pistachios.",
    targetFrame: 191,
    ariaLabel: "Assembled Pistachio Crunch cone with roasted pistachios",
  },
];

const TOTAL_FRAMES = 192;
const MAX_CACHE_SIZE = 72;
const MAX_CONCURRENT_FETCHES = 8;
const KEY_FRAMES = [0, 24, 48, 72, 96, 128, 151, 172, 191];

function getStageForFrame(frame: number): number {
  if (frame < 48) return 0;
  if (frame < 96) return 1;
  if (frame < 151) return 2;
  return 3;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

/**
 * Section 03 — From Scoop to Smile (replaces Our Bestsellers).
 * Single-source-of-truth rAF canvas player: updates canvas, timeline circles,
 * progress fill, description, and floating ingredients in the exact same frame.
 */
export default function ScoopStory() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const trackFillRef = useRef<HTMLDivElement | null>(null);
  const stageBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const stageCircleRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const stageLabelRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const descDesktopRef = useRef<HTMLParagraphElement | null>(null);
  const descMobileRef = useRef<HTMLParagraphElement | null>(null);

  const scoopAccentRef = useRef<SVGSVGElement | null>(null);
  const curlARef = useRef<HTMLImageElement | null>(null);
  const curlBRef = useRef<HTMLImageElement | null>(null);
  const shardsRef = useRef<HTMLImageElement | null>(null);
  const kernelARef = useRef<HTMLImageElement | null>(null);
  const kernelBRef = useRef<HTMLImageElement | null>(null);
  const crumbsARef = useRef<HTMLImageElement | null>(null);
  const crumbsBRef = useRef<HTMLImageElement | null>(null);

  const [manualFrame, setManualFrame] = useState(191);
  const prefersReduced = useReducedMotion();

  const targetFrameRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);
  const lastStageIdxRef = useRef(0);
  const dirRef = useRef(1);
  const isActiveRef = useRef(false);
  const isMobileRef = useRef(false);
  const frameDirRef = useRef<"/smile/" | "/smile-mobile/">("/smile/");
  const rafRef = useRef(0);
  const cacheRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const pendingRef = useRef<Set<number>>(new Set());
  const failedRef = useRef<Set<number>>(new Set());
  const stageTopRef = useRef(68);

  /**
   * Synchronize timeline, description, and floating ingredients in the exact
   * same animation frame as the drawn canvas frame — zero React commit lag.
   */
  const syncVisualsToFrame = useCallback(
    (frameIdx: number) => {
      const stageIdx = getStageForFrame(frameIdx);
      const stage = STAGES[stageIdx];
      const fillPct = `${(stageIdx / (STAGES.length - 1)) * 100}%`;

      if (trackFillRef.current) {
        if (isMobileRef.current) {
          trackFillRef.current.style.width = fillPct;
          trackFillRef.current.style.height = "100%";
        } else {
          trackFillRef.current.style.height = fillPct;
          trackFillRef.current.style.width = "100%";
        }
      }

      if (canvasRef.current) {
        canvasRef.current.setAttribute("aria-label", stage.ariaLabel);
      }

      if (stageIdx !== lastStageIdxRef.current) {
        lastStageIdxRef.current = stageIdx;

        STAGES.forEach((_, idx) => {
          const isActive = idx === stageIdx;
          const isCompleted = idx < stageIdx;
          const btn = stageBtnRefs.current[idx];
          const circle = stageCircleRefs.current[idx];
          const label = stageLabelRefs.current[idx];

          if (btn) {
            if (isActive) btn.setAttribute("aria-current", "step");
            else btn.removeAttribute("aria-current");
          }
          if (circle) {
            circle.className = `${styles.stageCircle} ${
              isActive
                ? styles.stageCircleActive
                : isCompleted
                  ? styles.stageCircleCompleted
                  : styles.stageCircleUpcoming
            }`;
          }
          if (label) {
            label.className = `${styles.stageLabel} ${
              isActive ? styles.stageLabelActive : ""
            }`;
          }
        });

        [descDesktopRef.current, descMobileRef.current].forEach((p) => {
          if (!p) return;
          p.textContent = stage.description;
        });
      }

      // Ingredient layers synced directly to rendered frame index
      const scoopAccentOpacity = prefersReduced ? 1 : clamp01((frameIdx - 48) / 14);
      const drizzleProgress = prefersReduced ? 1 : clamp01((frameIdx - 96) / 26);
      const crunchProgress = prefersReduced ? 1 : clamp01((frameIdx - 151) / 22);
      const frameProgress = frameIdx / (TOTAL_FRAMES - 1);

      if (scoopAccentRef.current) {
        scoopAccentRef.current.style.opacity = String(scoopAccentOpacity);
        scoopAccentRef.current.style.transform = `scale(${0.88 + scoopAccentOpacity * 0.12})`;
      }
      if (curlARef.current) {
        curlARef.current.style.opacity = String(drizzleProgress);
        curlARef.current.style.transform = `translate3d(${(1 - drizzleProgress) * -24}px, ${
          -frameProgress * 10
        }px, 0) rotate(${-18 + drizzleProgress * 8}deg) scale(${
          0.78 + drizzleProgress * 0.22
        })`;
      }
      if (curlBRef.current) {
        curlBRef.current.style.opacity = String(drizzleProgress);
        curlBRef.current.style.transform = `translate3d(${(1 - drizzleProgress) * 22}px, ${
          frameProgress * 8
        }px, 0) rotate(${22 - drizzleProgress * 10}deg) scale(${
          0.78 + drizzleProgress * 0.22
        })`;
      }
      if (shardsRef.current) {
        shardsRef.current.style.opacity = String(drizzleProgress * 0.9);
        shardsRef.current.style.transform = `translate3d(0, ${
          (1 - drizzleProgress) * 14
        }px, 0) rotate(${12 + frameProgress * 16}deg)`;
      }
      if (kernelARef.current) {
        kernelARef.current.style.opacity = String(crunchProgress);
        kernelARef.current.style.transform = `translate3d(${(1 - crunchProgress) * 16}px, ${
          -frameProgress * 10
        }px, 0) rotate(${18 + frameProgress * 12}deg) scale(${
          0.75 + crunchProgress * 0.25
        })`;
      }
      if (kernelBRef.current) {
        kernelBRef.current.style.opacity = String(crunchProgress);
        kernelBRef.current.style.transform = `translate3d(${(1 - crunchProgress) * -16}px, ${
          frameProgress * 8
        }px, 0) rotate(${-36 - frameProgress * 10}deg) scale(${
          0.75 + crunchProgress * 0.25
        })`;
      }
      if (crumbsARef.current) {
        crumbsARef.current.style.opacity = String(crunchProgress * 0.92);
        crumbsARef.current.style.transform = `scale(${0.7 + crunchProgress * 0.3})`;
      }
      if (crumbsBRef.current) {
        crumbsBRef.current.style.opacity = String(crunchProgress * 0.92);
        crumbsBRef.current.style.transform = `rotate(42deg) scale(${
          0.7 + crunchProgress * 0.3
        })`;
      }
    },
    [prefersReduced]
  );

  const drawFrameToCanvas = useCallback(
    (img: HTMLImageElement, frameIdx: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const rawDpr = window.devicePixelRatio || 1;
      const dpr = isMobileRef.current
        ? Math.min(rawDpr, 1.5)
        : Math.min(rawDpr, 2);
      const cssW = canvas.clientWidth || 360;
      const targetW = Math.min(720, Math.max(240, Math.round(cssW * dpr)));
      const targetH = Math.round((targetW * 16) / 9);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.clearRect(0, 0, targetW, targetH);
      ctx.drawImage(img, 0, 0, targetW, targetH);
      lastDrawnFrameRef.current = frameIdx;
      syncVisualsToFrame(frameIdx);
    },
    [syncVisualsToFrame]
  );

  const scheduleRef = useRef<() => void>(() => {});

  const paintAndPreload = useCallback(() => {
    const target = targetFrameRef.current;
    const cache = cacheRef.current;
    const pending = pendingRef.current;
    const failed = failedRef.current;

    // 1. Always keep timeline, description & floating accents synced immediately
    syncVisualsToFrame(target);

    // 2. Draw exact cached frame or nearest cached fallback (never blank)
    const exactImg = cache.get(target);
    if (exactImg) {
      if (lastDrawnFrameRef.current !== target) {
        drawFrameToCanvas(exactImg, target);
      }
    } else if (lastDrawnFrameRef.current !== target) {
      let best = -1;
      let bestDist = Infinity;
      for (const k of cache.keys()) {
        const dist = Math.abs(k - target);
        if (dist < bestDist) {
          best = k;
          bestDist = dist;
        }
      }
      if (
        best >= 0 &&
        best !== lastDrawnFrameRef.current &&
        (lastDrawnFrameRef.current < 0 ||
          bestDist < Math.abs(lastDrawnFrameRef.current - target))
      ) {
        const bestImg = cache.get(best);
        if (bestImg) drawFrameToCanvas(bestImg, best);
      }
    }

    // 3. Bounded LRU-by-distance eviction (preserves keyframes & avoids clearing on exit)
    if (cache.size > MAX_CACHE_SIZE) {
      const candidates = Array.from(cache.keys())
        .filter((k) => !KEY_FRAMES.includes(k))
        .sort((a, b) => Math.abs(b - target) - Math.abs(a - target));
      let toRemove = cache.size - MAX_CACHE_SIZE;
      for (const k of candidates) {
        if (toRemove <= 0) break;
        cache.delete(k);
        toRemove--;
      }
    }

    // 4. Priority queue: current target -> upcoming direction -> keyframes -> reverse lookahead
    const queue: number[] = [target];
    if (!prefersReduced) {
      const dir = dirRef.current || 1;
      for (const kf of KEY_FRAMES) {
        if (kf !== target) queue.push(kf);
      }
      for (let i = 1; i <= 16; i++) {
        queue.push(target + i * dir);
        if (i <= 6) queue.push(target - i * dir);
      }
    }

    for (const k of queue) {
      if (pending.size >= MAX_CONCURRENT_FETCHES) {
        // Always allow the exact current target frame to bypass the soft cap
        if (k !== target) break;
      }
      if (k < 0 || k >= TOTAL_FRAMES || cache.has(k) || pending.has(k) || failed.has(k)) {
        continue;
      }
      pending.add(k);
      const im = new window.Image();
      im.decoding = "async";
      const finalize = () => {
        pending.delete(k);
        cache.set(k, im);
        if (
          k === targetFrameRef.current ||
          lastDrawnFrameRef.current < 0 ||
          Math.abs(k - targetFrameRef.current) <
            Math.abs(lastDrawnFrameRef.current - targetFrameRef.current)
        ) {
          scheduleRef.current();
        }
      };
      im.onload = () => {
        if (typeof im.decode === "function") {
          im.decode().then(finalize).catch(finalize);
        } else {
          finalize();
        }
      };
      im.onerror = () => {
        pending.delete(k);
        failed.add(k);
      };
      im.src = `${frameDirRef.current}${String(k).padStart(3, "0")}.webp`;
    }
  }, [drawFrameToCanvas, prefersReduced, syncVisualsToFrame]);

  const updateFrameFromScroll = useCallback(() => {
    rafRef.current = 0;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const rect = track.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    // Skip work only when clearly far away, without fragile IO gating
    if (!isActiveRef.current && (rect.bottom < -900 || rect.top > vh + 900)) {
      return;
    }

    let nextTarget = manualFrame;
    if (!prefersReduced && vh > 480) {
      const y = rect.top - stageTopRef.current;
      const scrollSpan = Math.max(1, track.offsetHeight - stage.offsetHeight);
      const progress = clamp01(-y / scrollSpan);
      nextTarget = Math.round((TOTAL_FRAMES - 1) * progress);
    }

    if (nextTarget !== targetFrameRef.current) {
      dirRef.current = Math.sign(nextTarget - targetFrameRef.current) || 1;
    }
    targetFrameRef.current = nextTarget;
    paintAndPreload();
  }, [manualFrame, paintAndPreload, prefersReduced]);

  const scheduleUpdate = useCallback(() => {
    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(updateFrameFromScroll);
    }
  }, [updateFrameFromScroll]);

  useEffect(() => {
    scheduleRef.current = scheduleUpdate;
  }, [scheduleUpdate]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const mqAsset = window.matchMedia("(max-width: 767px)");
    const onMq = () => {
      isMobileRef.current = mq.matches;
      const nextDir: "/smile/" | "/smile-mobile/" = mqAsset.matches
        ? "/smile-mobile/"
        : "/smile/";
      if (frameDirRef.current !== nextDir) {
        frameDirRef.current = nextDir;
        cacheRef.current.clear();
        failedRef.current.clear();
        lastDrawnFrameRef.current = -1;
      }
      if (stageRef.current) {
        stageTopRef.current = parseFloat(getComputedStyle(stageRef.current).top) || 68;
      }
      scheduleUpdate();
    };
    onMq();
    mq.addEventListener("change", onMq);
    mqAsset.addEventListener("change", onMq);
    window.addEventListener("resize", onMq, { passive: true });
    let alive = true;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!alive || !stageRef.current) return;
        stageTopRef.current = parseFloat(getComputedStyle(stageRef.current).top) || 68;
        scheduleUpdate();
      });
    }
    return () => {
      alive = false;
      mq.removeEventListener("change", onMq);
      mqAsset.removeEventListener("change", onMq);
      window.removeEventListener("resize", onMq);
    };
  }, [scheduleUpdate]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        isActiveRef.current = Boolean(entry?.isIntersecting);
        if (isActiveRef.current) {
          scheduleUpdate();
        }
      },
      { rootMargin: "900px 0px" }
    );
    obs.observe(track);

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    const lenis = getLenisInstance();
    lenis?.on("scroll", scheduleUpdate);

    // Paint initial frame immediately on mount
    scheduleUpdate();

    return () => {
      obs.disconnect();
      lenis?.off("scroll", scheduleUpdate);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [scheduleUpdate]);

  useEffect(() => {
    scheduleUpdate();
  }, [manualFrame, prefersReduced, scheduleUpdate]);

  const handleStageClick = (stage: ConeStage) => {
    if (prefersReduced || window.innerHeight <= 480) {
      setManualFrame(stage.targetFrame);
      return;
    }
    const track = trackRef.current;
    const stageEl = stageRef.current;
    if (!track || !stageEl) return;
    const navTop = parseFloat(getComputedStyle(stageEl).top) || 68;
    const y = track.getBoundingClientRect().top - navTop;
    const span = Math.max(1, track.offsetHeight - stageEl.offsetHeight);
    const ratio = stage.targetFrame / (TOTAL_FRAMES - 1);
    const desiredScrollTop =
      window.scrollY + y + span * ratio + (stage.targetFrame === TOTAL_FRAMES - 1 ? 2 : 0);

    const lenis = getLenisInstance();
    if (lenis) {
      lenis.scrollTo(desiredScrollTop, { duration: 0.85 });
    } else {
      window.scrollTo({ top: desiredScrollTop, behavior: "smooth" });
    }
  };

  return (
    <div
      id="bestsellers"
      ref={trackRef}
      className={`${styles.track} [--story-nav:64px] md:[--story-nav:68px]`}
    >
      <section
        ref={stageRef}
        aria-label="From Scoop to Smile — The Making of a Cone"
        className={styles.stickyStage}
      >
        {/* LEFT 45%: Editorial Typography + Dynamic Copy + CTA */}
        <div className={styles.copyCol}>
          <div className={`font-sans ${styles.eyebrow}`}>
            <span>THE MAKING OF A CONE</span>
            <span aria-hidden="true" className={styles.eyebrowLine} />
          </div>

          <h2 className={`font-hero ${styles.heading}`}>
            <span className="block">From Scoop</span>
            <span className="block">
              <span>to</span>
              <span className={`font-script font-bold ${styles.smileWrap}`}>
                Smile
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 26"
                  fill="none"
                  preserveAspectRatio="none"
                  className={styles.smileUnderline}
                >
                  <path
                    d="M4 18C62 4 148 2 216 12"
                    stroke="#ED1674"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          </h2>

          <div className={styles.descSlot} aria-live="polite">
            <p ref={descDesktopRef} className={`font-sans ${styles.descText}`}>
              {STAGES[0].description}
            </p>
          </div>

          <div className={styles.ctaDesktopWrap}>
            <a
              href="#dessert-studio"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#dessert-studio");
              }}
              className={`font-sans ${styles.ctaBtn}`}
            >
              <span>Build yours</span>
              <ArrowRight
                className={`h-5 w-5 ${styles.ctaArrow}`}
                strokeWidth={2.4}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* CENTRE 40%: Seamless Blended 192-Frame Canvas + Floating Ingredients */}
        <div className={styles.coneCol}>
          <div className={styles.coneStage}>
            <div aria-hidden="true" className={styles.coneSpotlight} />
            <div aria-hidden="true" className={styles.coneGroundShadow} />
            <div aria-hidden="true" className={styles.coneTipShadow} />

            <div className={styles.canvasMaskWrap}>
              <canvas
                ref={canvasRef}
                width={720}
                height={1280}
                role="img"
                aria-label={STAGES[0].ariaLabel}
                className={styles.canvas}
              />
            </div>

            {/* Stage-Synchronized Photographic Floating Ingredients & Pink Accents */}
            <div aria-hidden="true" className={styles.ingredientsLayer}>
              <svg
                ref={scoopAccentRef}
                viewBox="0 0 100 100"
                fill="none"
                stroke="#ED1674"
                strokeWidth="1.2"
                strokeLinecap="round"
                style={{ opacity: 0 }}
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <path d="M81 17L82.5 13M83.5 19.5L87 16.5M84.5 22.5L88.5 21.5" />
                <path d="M18 74L13.5 72M17 78L12 78M18.5 81.5L15 84.5" />
              </svg>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={curlARef}
                src="/assets/signature/curl-a.webp"
                alt=""
                style={{ left: "2%", top: "17%", opacity: 0 }}
                className="absolute w-[16%] object-contain drop-shadow-[0_10px_14px_rgba(74,33,24,0.22)]"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={curlBRef}
                src="/assets/signature/curl-b.webp"
                alt=""
                style={{ right: "4%", top: "59%", opacity: 0 }}
                className="absolute w-[15%] object-contain drop-shadow-[0_10px_14px_rgba(74,33,24,0.22)]"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={shardsRef}
                src="/assets/signature/shards.webp"
                alt=""
                style={{ left: "12%", top: "33%", opacity: 0 }}
                className="absolute w-[8.5%] object-contain drop-shadow-[0_8px_10px_rgba(74,33,24,0.2)]"
              />

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={kernelARef}
                src="/assets/signature/kernel.webp"
                alt=""
                style={{ right: "6%", top: "33%", opacity: 0 }}
                className="absolute w-[10%] object-contain drop-shadow-[0_10px_12px_rgba(74,33,24,0.22)]"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={kernelBRef}
                src="/assets/signature/kernel.webp"
                alt=""
                style={{ left: "5%", top: "56%", opacity: 0 }}
                className="absolute w-[9.5%] object-contain drop-shadow-[0_10px_12px_rgba(74,33,24,0.22)]"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={crumbsARef}
                src="/assets/signature/crumbs.webp"
                alt=""
                style={{ left: "9%", top: "37%", opacity: 0 }}
                className="absolute w-[9.5%] object-contain"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={crumbsBRef}
                src="/assets/signature/crumbs.webp"
                alt=""
                style={{ right: "9%", top: "49%", opacity: 0 }}
                className="absolute w-[9.5%] object-contain"
              />
            </div>
          </div>
        </div>

        {/* RIGHT 15%: Interactive Vertical Progress Timeline */}
        <nav aria-label="Cone assembly stages" className={styles.timelineCol}>
          <div className={styles.timelineList}>
            <div aria-hidden="true" className={styles.timelineTrackLine}>
              <div ref={trackFillRef} className={styles.timelineTrackFill} />
            </div>

            {STAGES.map((stage, idx) => (
              <button
                key={stage.id}
                ref={(el) => {
                  stageBtnRefs.current[idx] = el;
                }}
                type="button"
                aria-current={idx === 0 ? "step" : undefined}
                onClick={() => handleStageClick(stage)}
                className={`font-sans ${styles.stageBtn}`}
              >
                <span
                  ref={(el) => {
                    stageCircleRefs.current[idx] = el;
                  }}
                  className={`${styles.stageCircle} ${
                    idx === 0 ? styles.stageCircleActive : styles.stageCircleUpcoming
                  }`}
                >
                  {stage.num}
                </span>
                <span
                  ref={(el) => {
                    stageLabelRefs.current[idx] = el;
                  }}
                  className={`${styles.stageLabel} ${
                    idx === 0 ? styles.stageLabelActive : ""
                  }`}
                >
                  {stage.label}
                </span>
              </button>
            ))}
          </div>
        </nav>

        {/* Mobile-only Bottom Description + CTA */}
        <div className={styles.mobileFooter}>
          <div className={styles.mobileDescSlot} aria-live="polite">
            <p ref={descMobileRef} className={`font-sans ${styles.descText}`}>
              {STAGES[0].description}
            </p>
          </div>
          <a
            href="#dessert-studio"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#dessert-studio");
            }}
            className={`font-sans ${styles.ctaBtn}`}
          >
            <span>Build yours</span>
            <ArrowRight
              className={`h-4 w-4 ${styles.ctaArrow}`}
              strokeWidth={2.4}
              aria-hidden="true"
            />
          </a>
        </div>
      </section>
    </div>
  );
}
