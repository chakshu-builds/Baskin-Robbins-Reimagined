"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { DESSERT_CATEGORIES } from "@/data/dessert-categories";
import {
  FLAVOUR_BY_ID,
  getBaseVariantsForCategory,
  LAYERED_FLAVOUR_URLS,
  MILKSHAKE_FLAVOURS,
  SUNDAE_EXTRA_TOPPINGS,
  SUNDAE_SAUCE_OPTIONS,
} from "@/data/dessert-customizer";
import {
  PRESET_RENDER_CONFIGS,
  resolvePresetCustomization,
} from "@/data/dessert-presets";
import { type LayeredScoopItem } from "@/features/dessert-studio/renderers/LayeredDessertRenderer";
import {
  AccordionIcon,
  type AccordionGroupId,
} from "@/features/dessert-studio/components/StudioIcons";
import { BaseSelector } from "@/features/dessert-studio/components/BaseSelector";
import { BaseVariantSelector } from "@/features/dessert-studio/components/BaseVariantSelector";
import { ScoopCountSelector } from "@/features/dessert-studio/components/ScoopCountSelector";
import { FlavourSelector } from "@/features/dessert-studio/components/FlavourSelector";
import { MilkshakeControls } from "@/features/dessert-studio/components/MilkshakeControls";
import { SauceSelector } from "@/features/dessert-studio/components/SauceSelector";
import { ToppingSelector } from "@/features/dessert-studio/components/ToppingSelector";
import { GarnishSelector } from "@/features/dessert-studio/components/GarnishSelector";
import { CreationSummary } from "@/features/dessert-studio/components/CreationSummary";
import { PresetSelector } from "@/features/dessert-studio/components/PresetSelector";
import { DessertPreview } from "@/features/dessert-studio/components/DessertPreview";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { GSAP_EASES } from "@/lib/motion-config";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useBuilderStore } from "@/store/builder-store";

interface DessertStudioProps {
  activeCategoryIndex: number;
  onSelectCategory: (index: number) => void;
  onClose: () => void;
}

/**
 * Full-width, art-directed Dessert Studio ("Create your own.").
 * Orchestrates the 30% / 40% / 30% composition using cohesive selector
 * and preview subcomponents sharing a single Zustand store.
 */
export function DessertStudio({
  activeCategoryIndex,
  onSelectCategory,
  onClose,
}: DessertStudioProps) {
  const studioRef = useRef<HTMLDivElement | null>(null);
  const canvasWrapRef = useRef<HTMLDivElement | null>(null);
  const underlineRef = useRef<SVGPathElement | null>(null);
  const hasScrolledOnMountRef = useRef(false);

  const prefersReduced = useReducedMotion();

  const studioMode = useBuilderStore((s) => s.studioMode);
  const setStudioMode = useBuilderStore((s) => s.setStudioMode);
  const drafts = useBuilderStore((s) => s.drafts);
  const setBaseVariant = useBuilderStore((s) => s.setBaseVariant);
  const setScoopCount = useBuilderStore((s) => s.setScoopCount);
  const resetDraft = useBuilderStore((s) => s.resetDraft);
  const layeredScoops = useBuilderStore((s) => s.layeredScoops);
  const layeredActiveSlot = useBuilderStore((s) => s.layeredActiveSlot);
  const setLayeredActiveSlot = useBuilderStore((s) => s.setLayeredActiveSlot);
  const setLayeredSlotFlavour = useBuilderStore((s) => s.setLayeredSlotFlavour);
  const removeLayeredScoop = useBuilderStore((s) => s.removeLayeredScoop);
  const baseCustomizations = useBuilderStore((s) => s.baseCustomizations);
  const setBaseSauce = useBuilderStore((s) => s.setBaseSauce);
  const toggleBaseOption = useBuilderStore((s) => s.toggleBaseOption);
  const toggleBaseTopping = useBuilderStore((s) => s.toggleBaseTopping);
  const milkshakeShake = useBuilderStore((s) => s.milkshakeShake);
  const setMilkshakeFlavour = useBuilderStore((s) => s.setMilkshakeFlavour);

  const category = DESSERT_CATEGORIES[activeCategoryIndex];
  const isMilkshake = category.id === "milkshakes";
  const isSundae = category.id === "sundaes";
  const supportsExtras = isSundae || isMilkshake;
  const supportsSauce = !isMilkshake;

  const activeDraft = drafts[category.id];
  const activeCustomization = baseCustomizations[category.id];
  const currentScoops = layeredScoops[category.id];
  const currentLayeredSlot = layeredActiveSlot[category.id];
  const hasContent = isMilkshake
    ? milkshakeShake !== "empty"
    : currentScoops.length > 0;

  const baseVariants = getBaseVariantsForCategory(category.id);
  const activeVariant =
    baseVariants.find((v) => v.id === activeDraft.baseId) ?? baseVariants[0];

  const [openGroup, setOpenGroup] = useState<AccordionGroupId>("flavours");
  const [presetByCategory, setPresetByCategory] = useState<
    Record<string, number>
  >({});

  const presetIndex = presetByCategory[category.id] ?? 0;
  const safePresetIndex =
    presetIndex < category.presets.length ? presetIndex : 0;
  const activePreset = category.presets[safePresetIndex];

  // Align Dessert Studio below sticky navbar once on Explore mount
  useEffect(() => {
    if (hasScrolledOnMountRef.current) return;
    hasScrolledOnMountRef.current = true;
    const el = studioRef.current;
    if (!el) return;
    const navEl = document.querySelector<HTMLElement>("[data-hero-nav]");
    const navH = Math.round(navEl?.getBoundingClientRect().height || 68);
    el.style.scrollMarginTop = `${navH}px`;
    el.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  }, [prefersReduced]);

  useIsomorphicLayoutEffect(() => {
    const el = studioRef.current;
    if (!el || prefersReduced) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const reveals = el.querySelectorAll<HTMLElement>("[data-ds-reveal]");
      const bases = el.querySelectorAll<HTMLElement>("[data-ds-base]");
      const underline = underlineRef.current;

      const tl = gsap.timeline({ defaults: { clearProps: "transform,opacity" } });

      tl.fromTo(
        el,
        { opacity: 0 },
        { opacity: 1, duration: 0.4, ease: "power2.out" },
        0
      );

      if (reveals.length) {
        tl.fromTo(
          reveals,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.045,
            ease: GSAP_EASES.primaryOut,
          },
          0.05
        );
      }

      if (bases.length) {
        tl.fromTo(
          bases,
          { scale: 0.9, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.45,
            stagger: 0.04,
            ease: GSAP_EASES.primaryOut,
          },
          0.12
        );
      }

      if (underline) {
        const len = underline.getTotalLength();
        gsap.set(underline, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(
          underline,
          { strokeDashoffset: 0, duration: 0.48, ease: GSAP_EASES.primaryOut },
          0.22
        );
      }
    }, el);

    return () => ctx.revert();
  }, [prefersReduced]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleResetCreation = () => {
    if (studioMode === "custom") {
      resetDraft(category.id);
      setOpenGroup("flavours");
    } else {
      setPresetByCategory((prev) => ({ ...prev, [category.id]: 0 }));
    }
  };

  const activePresetConfig = PRESET_RENDER_CONFIGS[activePreset.id];
  const displayScoopIds =
    studioMode === "custom" ? currentScoops : activePresetConfig?.scoops ?? [];

  const layeredScoopItems: LayeredScoopItem[] = displayScoopIds.flatMap(
    (fid): LayeredScoopItem[] => {
      const url = LAYERED_FLAVOUR_URLS[fid];
      const meta = FLAVOUR_BY_ID.get(fid);
      if (!url || !meta) return [];
      return [{ id: fid, name: meta.name, imageUrl: url }];
    }
  );

  const displayBaseId =
    studioMode === "custom"
      ? activeDraft.baseId
      : activePresetConfig?.baseId ?? activeDraft.baseId;
  const displayBaseLabel =
    studioMode === "custom"
      ? activeVariant.label
      : activePresetConfig?.baseLabel ?? activeVariant.label;
  const displayCustomization =
    studioMode === "custom"
      ? activeCustomization
      : activePresetConfig
        ? resolvePresetCustomization(activePresetConfig)
        : activeCustomization;
  const displayMilkshakeShake =
    studioMode === "custom"
      ? milkshakeShake
      : activePresetConfig?.milkshakeShake ?? "empty";

  // Accordion summaries
  const flavoursSummary = isMilkshake
    ? milkshakeShake === "empty"
      ? "Choose shake"
      : MILKSHAKE_FLAVOURS.find((d) => d.id === milkshakeShake)?.label ?? "Shake"
    : currentScoops.length === 0
      ? "Choose scoops"
      : currentScoops
          .map((id) => FLAVOUR_BY_ID.get(id)?.name ?? id)
          .join(", ");

  const sauceSummary = supportsSauce
    ? SUNDAE_SAUCE_OPTIONS.find((s) => s.id === activeCustomization.sauce)?.label ??
      "No Sauce"
    : "Not available";

  const activeToppingNames = SUNDAE_EXTRA_TOPPINGS.filter(
    (t) => activeCustomization.toppings[t.key]
  ).map((t) =>
    t.label
      .replace("Crushed ", "")
      .replace("Roasted ", "")
      .replace("Rainbow ", "")
  );
  const toppingsSummary =
    activeToppingNames.length > 0 ? activeToppingNames.join(", ") : "None";

  const activeExtrasNames: string[] = [];
  if (isMilkshake && activeCustomization.cream) activeExtrasNames.push("Cream");
  if (activeCustomization.wafer) activeExtrasNames.push("Wafer");
  if (isMilkshake && activeCustomization.straw) activeExtrasNames.push("Straw");
  if (activeCustomization.cherry) activeExtrasNames.push("Cherry");
  const extrasSummary = supportsExtras
    ? activeExtrasNames.length > 0
      ? activeExtrasNames.join(", ")
      : "None"
    : "Not available";

  const accordionItems: Array<{
    id: AccordionGroupId;
    title: string;
    summary: string;
    hidden?: boolean;
  }> = [
    { id: "flavours", title: "FLAVOURS", summary: flavoursSummary },
    { id: "sauce", title: "SAUCE", summary: sauceSummary, hidden: !supportsSauce },
    { id: "toppings", title: "TOPPINGS", summary: toppingsSummary },
    {
      id: "extras",
      title: "EXTRAS",
      summary: extrasSummary,
      hidden: !supportsExtras,
    },
  ];

  return (
    <div
      ref={studioRef}
      id="dessert-3d-preview"
      role="region"
      aria-label="The Dessert Studio"
      className="relative w-full scroll-mt-20 overflow-x-clip text-[#071638] lg:scroll-mt-24"
      style={{
        background:
          "radial-gradient(ellipse 60% 68% at 50% 48%, #FFF7E4 0%, #E7F4D8 50%, #CEEABD 100%)",
      }}
    >
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 pt-3 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-5 md:px-[4vw] md:pt-8 md:pb-12 lg:pt-10 lg:pb-14">
        {/* === MOBILE TOP ACTION ROW (Back to menu left, Start over/Reset right) === */}
        <div className="mb-2 flex items-center justify-between gap-3 md:hidden">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#071638]/25 bg-white/65 px-4 font-sans text-xs font-bold text-[#071638] transition-colors hover:border-[#071638] hover:bg-[#071638] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2.3} aria-hidden="true" />
            <span>Back to menu</span>
          </button>
          <button
            type="button"
            onClick={handleResetCreation}
            className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full px-3.5 font-sans text-xs font-bold text-[#FF087A] transition-colors hover:bg-[#FF087A]/10"
          >
            {studioMode === "custom" ? "Reset" : "Start over"}
          </button>
        </div>

        <div className="grid grid-cols-1 items-start gap-3 md:gap-6 lg:grid-cols-[30fr_40fr_30fr] lg:gap-5">
          {/* === LEFT 30%: BASE SELECTION & CONFIGURATION === */}
          <div className="order-1 lg:max-h-[calc(100svh-110px)] lg:overflow-y-auto lg:pr-1">
            <div
              data-ds-reveal
              className="inline-flex items-center gap-3 font-sans text-[12px] font-bold uppercase tracking-[0.18em] text-[#071638]"
            >
              <span>THE DESSERT STUDIO</span>
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-8 rounded-full bg-[#FF087A]"
              />
            </div>

            <h2
              data-ds-reveal
              className="mt-1.5 font-hero text-[clamp(34px,9vw,48px)] font-normal leading-[0.9] tracking-[-0.02em] text-[#071638] md:mt-2 md:text-[clamp(42px,4.8vw,74px)] md:leading-[0.88]"
            >
              <span className="md:block">Create your </span>
              <span className="relative mt-0.5 inline-block pb-1.5 font-script text-[1.15em] font-bold text-[#FF087A] md:pb-2.5">
                own.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 20"
                  fill="none"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-full"
                >
                  <path
                    ref={underlineRef}
                    d="M4 15C58 5 148 4 216 11"
                    stroke="#FF087A"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            {/* Segmented Mode Toggle */}
            <div
              role="group"
              aria-label="Studio mode"
              className="mt-3 inline-flex rounded-full bg-white/60 p-1 shadow-xs md:mt-4"
            >
              <button
                type="button"
                aria-pressed={studioMode === "custom"}
                onClick={() => setStudioMode("custom")}
                className={`min-h-[40px] cursor-pointer rounded-full px-4 font-sans text-xs font-bold transition-colors md:min-h-[38px] ${
                  studioMode === "custom"
                    ? "bg-[#071638] text-white"
                    : "text-[#071638] hover:text-[#FF087A]"
                }`}
              >
                Create your own
              </button>
              <button
                type="button"
                aria-pressed={studioMode === "presets"}
                onClick={() => setStudioMode("presets")}
                className={`min-h-[40px] cursor-pointer rounded-full px-4 font-sans text-xs font-bold transition-colors md:min-h-[38px] ${
                  studioMode === "presets"
                    ? "bg-[#071638] text-white"
                    : "text-[#071638] hover:text-[#FF087A]"
                }`}
              >
                Presets
              </button>
            </div>

            <BaseSelector
              activeCategoryIndex={activeCategoryIndex}
              onSelectBase={(categoryId, catIndex) => {
                resetDraft(categoryId);
                setOpenGroup("flavours");
                onSelectCategory(catIndex);
              }}
            />

            {studioMode === "custom" && (
              <div className="mt-4 space-y-4">
                <BaseVariantSelector
                  variants={baseVariants}
                  activeBaseId={activeDraft.baseId}
                  onSelectVariant={(baseId) => setBaseVariant(category.id, baseId)}
                />
                {!isMilkshake && (
                  <ScoopCountSelector
                    supportedScoops={activeVariant.supportedScoops}
                    activeCount={activeDraft.scoopCount}
                    onSelectCount={(count) => setScoopCount(category.id, count)}
                  />
                )}
              </div>
            )}

            <div className="mt-6 hidden md:block">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#071638]/25 bg-white/55 px-5 font-sans text-xs font-bold text-[#071638] transition-colors hover:border-[#071638] hover:bg-[#071638] hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={2.3} aria-hidden="true" />
                <span>Back to menu</span>
              </button>
            </div>
          </div>

          {/* === CENTRE 40%: LARGE INTERACTIVE DESSERT PREVIEW === */}
          <DessertPreview
            wrapRef={canvasWrapRef}
            categoryId={category.id}
            baseId={displayBaseId}
            baseLabel={displayBaseLabel}
            scoops={layeredScoopItems}
            customization={displayCustomization}
            milkshakeShake={displayMilkshakeShake}
          />

          {/* === RIGHT 30%: WARM IVORY ROUNDED CUSTOMIZATION PANEL === */}
          <div className="order-3 relative z-30 lg:max-h-[calc(100svh-110px)] lg:overflow-y-auto lg:pl-1">
            <div className="rounded-t-[26px] rounded-b-[20px] border border-[#071638]/8 bg-[#FFFAEE] px-5 pt-4 pb-5 shadow-[0_18px_48px_rgba(7,22,56,0.08)] md:rounded-[26px] md:p-6">
              <div className="flex items-center justify-between gap-3">
                <h3
                  data-ds-reveal
                  className="font-hero text-[clamp(22px,2.3vw,34px)] font-normal tracking-[-0.02em] text-[#071638]"
                >
                  Your creation
                </h3>
                <button
                  type="button"
                  onClick={handleResetCreation}
                  className="hidden min-h-[36px] cursor-pointer items-center rounded-full px-3 font-sans text-xs font-bold text-[#FF087A] transition-colors hover:bg-[#FF087A]/10 md:inline-flex"
                >
                  {studioMode === "custom" ? "Reset" : "Start over"}
                </button>
              </div>

              {studioMode === "custom" ? (
                <>
                  <CreationSummary
                    isMilkshake={isMilkshake}
                    scoopCount={activeDraft.scoopCount}
                    currentScoops={currentScoops}
                    currentLayeredSlot={currentLayeredSlot}
                    milkshakeShake={milkshakeShake}
                    onSelectSlot={(idx) => setLayeredActiveSlot(category.id, idx)}
                    onRemoveScoop={(idx) => removeLayeredScoop(category.id, idx)}
                  />

                  <div className="mt-4 divide-y divide-[#071638]/10 border-t border-[#071638]/10">
                    {accordionItems
                      .filter((g) => !g.hidden)
                      .map((group) => {
                        const isOpen = openGroup === group.id;
                        return (
                          <div key={group.id} className="py-1">
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() =>
                                setOpenGroup((prev) =>
                                  prev === group.id ? prev : group.id
                                )
                              }
                              className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 py-2.5 text-left transition-colors hover:text-[#FF087A]"
                            >
                              <span className="flex items-center gap-2.5 font-sans text-xs font-bold tracking-[0.12em] text-[#071638]">
                                <AccordionIcon group={group.id} />
                                <span>{group.title}</span>
                              </span>
                              <span className="flex min-w-0 items-center gap-2">
                                <span className="max-w-[140px] truncate font-sans text-xs font-medium text-[#071638]/65">
                                  {group.summary}
                                </span>
                                <ChevronDown
                                  className={`h-4 w-4 shrink-0 text-[#071638]/70 transition-transform duration-300 ${
                                    isOpen ? "rotate-180 text-[#FF087A]" : ""
                                  }`}
                                  strokeWidth={2.2}
                                  aria-hidden="true"
                                />
                              </span>
                            </button>

                            <div
                              inert={!isOpen || undefined}
                              aria-hidden={!isOpen || undefined}
                              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                              }`}
                            >
                              <div className="overflow-hidden">
                                <div className="pt-1.5 pb-3">
                                  {group.id === "flavours" &&
                                    (isMilkshake ? (
                                      <MilkshakeControls
                                        activeShake={milkshakeShake}
                                        onSelectShake={setMilkshakeFlavour}
                                      />
                                    ) : (
                                      <FlavourSelector
                                        activeFlavourId={
                                          currentScoops[currentLayeredSlot]
                                        }
                                        onSelectFlavour={(fid) =>
                                          setLayeredSlotFlavour(category.id, fid)
                                        }
                                      />
                                    ))}

                                  {group.id === "sauce" && supportsSauce && (
                                    <SauceSelector
                                      hasContent={hasContent}
                                      isMilkshake={isMilkshake}
                                      activeSauce={activeCustomization.sauce}
                                      onSelectSauce={(sauce) =>
                                        setBaseSauce(category.id, sauce)
                                      }
                                    />
                                  )}

                                  {group.id === "toppings" && (
                                    <ToppingSelector
                                      hasContent={hasContent}
                                      isMilkshake={isMilkshake}
                                      toppings={activeCustomization.toppings}
                                      onToggleTopping={(key) =>
                                        toggleBaseTopping(category.id, key)
                                      }
                                    />
                                  )}

                                  {group.id === "extras" && supportsExtras && (
                                    <GarnishSelector
                                      hasContent={hasContent}
                                      isMilkshake={isMilkshake}
                                      customization={activeCustomization}
                                      onToggleOption={(key) =>
                                        toggleBaseOption(category.id, key)
                                      }
                                    />
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </>
              ) : (
                <PresetSelector
                  presets={category.presets}
                  activeIndex={safePresetIndex}
                  onSelectPreset={(idx) =>
                    setPresetByCategory((prev) => ({
                      ...prev,
                      [category.id]: idx,
                    }))
                  }
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
