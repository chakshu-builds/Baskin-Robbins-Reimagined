"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Sparkles,
  Undo2,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionWrapper, type SectionTheme } from "@/components/layout/SectionWrapper";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { IconButton } from "@/components/ui/IconButton";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { ProductMedia } from "@/components/ui/ProductMedia";
import { SecondaryButton } from "@/components/ui/SecondaryButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";
import {
  COLOUR_SWATCHES,
  RADIUS_TOKENS,
  SPACING_TOKENS,
  TYPOGRAPHY_SCALE,
} from "@/lib/design-tokens";

const THEME_OPTIONS: { id: SectionTheme; label: string }[] = [
  { id: "vanilla", label: "Warm Vanilla" },
  { id: "navy", label: "Midnight Navy" },
  { id: "chocolate", label: "Deep Chocolate" },
  { id: "pistachio", label: "Pistachio" },
  { id: "strawberry", label: "Strawberry" },
  { id: "mango", label: "Mango" },
  { id: "lavender", label: "Lavender" },
];

export function DesignSystemPreview() {
  const [activeTheme, setActiveTheme] = useState<SectionTheme>("vanilla");
  const [revealKey, setRevealKey] = useState(0);
  const [clickCount, setClickCount] = useState(0);

  const isDarkTheme = activeTheme === "navy" || activeTheme === "chocolate";

  return (
    <div className="min-h-screen">
      {/* Top Dev Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--br-navy)]/10 bg-[var(--br-vanilla)]/90 backdrop-blur-md">
        <Container className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-display text-xl font-bold tracking-tight text-[var(--br-navy)]">
              BR<span className="text-[var(--br-pink)]">31</span>{" "}
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--br-navy)]/60">
                Design System
              </span>
            </span>
          </div>

          <nav
            aria-label="Design system sections"
            className="hidden items-center gap-6 md:flex"
          >
            <AnimatedLink href="#colours">Colours</AnimatedLink>
            <AnimatedLink href="#typography">Typography</AnimatedLink>
            <AnimatedLink href="#buttons">Buttons</AnimatedLink>
            <AnimatedLink href="#motion">Motion</AnimatedLink>
            <AnimatedLink href="#layout">Grid &amp; Spacing</AnimatedLink>
          </nav>

          <PrimaryButton href="/" variant="navy" showArrow={false} icon={<ArrowLeft className="h-4 w-4" />}>
            Home
          </PrimaryButton>
        </Container>
      </header>

      {/* Hero Banner */}
      <SectionWrapper theme="navy" padding="md">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <SectionHeading
                eyebrow="INTERNAL PREVIEW — PHASE 01"
                title="Design Tokens &"
                accent="Component Kit."
                tone="light"
                size="display"
                subtitle="Provisional design tokens extracted from approved mockups. Fonts use Fredoka (display), DM Sans (body), and Caveat (script accent) until verified brand font files arrive."
              />
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <PrimaryButton href="#colours" variant="pink">
                Inspect Tokens
              </PrimaryButton>
              <SecondaryButton href="#buttons" variant="outline-light">
                Controls
              </SecondaryButton>
            </div>
          </div>
        </Container>
      </SectionWrapper>

      {/* 1. Colour Swatches */}
      <SectionWrapper id="colours" theme="vanilla" padding="md">
        <Container>
          <SectionHeading
            eyebrow="01 — COLOUR SYSTEM"
            title="Controlled Section"
            accent="Palettes."
            size="secondary"
            subtitle="Every colour is bound to a CSS variable. Sections use controlled, harmonious palettes rather than applying all colours simultaneously."
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COLOUR_SWATCHES.map((swatch) => (
              <div
                key={swatch.token}
                className="flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--br-navy)]/12 bg-[var(--br-white)]"
              >
                <div
                  className="flex h-28 items-end justify-between p-4"
                  style={{ backgroundColor: swatch.hex, color: swatch.textOn }}
                >
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                    {swatch.hex}
                  </span>
                  <span className="font-mono text-[11px] opacity-80">
                    {swatch.token}
                  </span>
                </div>
                <div className="flex-1 p-4">
                  <h3 className="font-display text-lg font-semibold text-[var(--br-navy)]">
                    {swatch.name}
                  </h3>
                  <p className="mt-1 text-sm leading-snug text-[var(--br-navy)]/75">
                    {swatch.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* 2. Typography Scale */}
      <SectionWrapper id="typography" theme="pistachio" padding="md">
        <Container>
          <SectionHeading
            eyebrow="02 — TYPOGRAPHY"
            title="Fluid Clamp"
            accent="Hierarchy."
            size="secondary"
            subtitle="Fluid CSS clamp() scales smoothly from 375px mobile viewports up to 1920px large desktops."
          />

          <div className="mt-10 space-y-6">
            {TYPOGRAPHY_SCALE.map((item) => (
              <div
                key={item.token}
                className="rounded-[var(--radius-card)] border border-[var(--br-navy)]/12 bg-[var(--br-white)]/80 p-6 md:p-8"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--br-navy)]/10 pb-3 text-xs font-medium text-[var(--br-navy)]/70">
                  <span className="font-semibold uppercase tracking-[0.12em] text-[var(--br-navy)]">
                    {item.name}
                  </span>
                  <span className="font-mono">
                    {item.token} · {item.range} · LH {item.lineHeight}
                  </span>
                </div>
                <p
                  className={
                    item.name === "Body Copy" || item.name === "Small Label / Eyebrow"
                      ? "font-sans"
                      : "font-display"
                  }
                  style={{
                    fontSize: `var(${item.token})`,
                    lineHeight: item.lineHeight,
                    letterSpacing: item.tracking,
                    fontWeight: item.weight,
                  }}
                >
                  {item.sample}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* 3. Interactive Buttons & Surface Theme Switcher */}
      <SectionWrapper id="buttons" theme={activeTheme} padding="md">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="03 — CONTROLS & SURFACES"
              title="Buttons &"
              accent="Interactions."
              size="secondary"
              tone={isDarkTheme ? "light" : "dark"}
              subtitle="Test pill CTAs, secondary actions, and circular icon controls across every approved section surface."
            />

            <div className="flex flex-wrap gap-2">
              {THEME_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActiveTheme(opt.id)}
                  className={`rounded-[var(--radius-pill)] px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    activeTheme === opt.id
                      ? "bg-[var(--br-pink)] text-[var(--br-white)]"
                      : isDarkTheme
                        ? "border border-[var(--br-vanilla)]/25 text-[var(--br-vanilla)] hover:border-[var(--br-vanilla)]"
                        : "border border-[var(--br-navy)]/20 text-[var(--br-navy)] hover:border-[var(--br-navy)]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Primary & Secondary Buttons */}
            <div className="space-y-6 rounded-[var(--radius-card)] border border-current/15 p-6 md:p-8">
              <h3 className="font-display text-2xl font-semibold">
                Button Variants
              </h3>
              <div className="flex flex-wrap items-center gap-4">
                <PrimaryButton
                  variant="pink"
                  onClick={() => setClickCount((c) => c + 1)}
                >
                  Taste the drop
                </PrimaryButton>
                <PrimaryButton
                  variant="navy"
                  onClick={() => setClickCount((c) => c + 1)}
                >
                  Add to bag
                </PrimaryButton>
                <PrimaryButton
                  variant="vanilla"
                  onClick={() => setClickCount((c) => c + 1)}
                >
                  Explore flavour
                </PrimaryButton>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <SecondaryButton
                  variant={isDarkTheme ? "outline-light" : "outline-navy"}
                >
                  View combo
                </SecondaryButton>
                <SecondaryButton
                  variant={isDarkTheme ? "ghost-light" : "ghost-navy"}
                  showArrow={false}
                >
                  Start over
                </SecondaryButton>
              </div>

              <p className="text-sm opacity-75">
                Interactive tap counter: <strong>{clickCount}</strong>
              </p>
            </div>

            {/* Icon Controls & Animated Links */}
            <div className="space-y-6 rounded-[var(--radius-card)] border border-current/15 p-6 md:p-8">
              <h3 className="font-display text-2xl font-semibold">
                Icon Controls &amp; Links
              </h3>

              <div className="flex flex-wrap items-center gap-4">
                <IconButton ariaLabel="Previous flavour" variant="pink" size="md">
                  <ChevronLeft className="h-5 w-5" />
                </IconButton>
                <IconButton ariaLabel="Next flavour" variant="navy" size="md">
                  <ChevronRight className="h-5 w-5" />
                </IconButton>
                <IconButton ariaLabel="Undo step" variant="vanilla" size="md">
                  <Undo2 className="h-4 w-4" />
                </IconButton>
                <IconButton ariaLabel="Reset creation" variant="subtle" size="md">
                  <RotateCcw className="h-4 w-4" />
                </IconButton>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <AnimatedLink href="#colours" tone={isDarkTheme ? "light" : "dark"}>
                  Flavours
                </AnimatedLink>
                <AnimatedLink href="#typography" tone={isDarkTheme ? "light" : "dark"}>
                  Our process
                </AnimatedLink>
                <AnimatedLink href="#motion" tone={isDarkTheme ? "light" : "dark"}>
                  About
                </AnimatedLink>
              </div>
            </div>
          </div>
        </Container>
      </SectionWrapper>

      {/* 4. Motion & SplitTextReveal */}
      <SectionWrapper id="motion" theme="chocolate" padding="md">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="04 — MOTION PRIMITIVES"
              title="Masked Text"
              accent="Reveals."
              tone="light"
              size="secondary"
              subtitle="GSAP ScrollTrigger word-mask choreography with automatic prefers-reduced-motion fallback."
            />
            <PrimaryButton
              variant="vanilla"
              icon={<Sparkles className="h-4 w-4" />}
              onClick={() => setRevealKey((k) => k + 1)}
            >
              Replay Reveal
            </PrimaryButton>
          </div>

          <div className="mt-10 rounded-[var(--radius-card)] border border-[var(--br-vanilla)]/15 bg-[var(--br-chocolate)]/60 p-8 md:p-12">
            <SplitTextReveal
              key={revealKey}
              text="Chocolate ice cream, fudgy brownie bites and ribbons of rich cocoa fudge."
              as="p"
              triggerOnScroll={false}
              className="font-display text-[length:var(--text-product)] font-semibold leading-[1.08] text-[var(--br-vanilla)]"
            />
          </div>
        </Container>
      </SectionWrapper>

      {/* 5. Spacing, Radii & Responsive 12-Col Grid */}
      <SectionWrapper id="layout" theme="vanilla" padding="md">
        <Container>
          <SectionHeading
            eyebrow="05 — LAYOUT & MEDIA"
            title="12-Column Grid &"
            accent="Spacing."
            size="secondary"
            subtitle="Responsive grid proportions, fluid spacing tokens, and ProductMedia placeholders for pending isolated photography."
          />

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-[var(--radius-card)] border border-[var(--br-navy)]/12 bg-[var(--br-white)] p-6">
                <h3 className="font-display text-xl font-semibold">
                  Spacing Tokens
                </h3>
                <ul className="mt-4 space-y-3 text-sm">
                  {SPACING_TOKENS.map((sp) => (
                    <li
                      key={sp.token}
                      className="flex items-center justify-between border-b border-[var(--br-navy)]/8 pb-2"
                    >
                      <span className="font-medium">{sp.name}</span>
                      <code className="font-mono text-xs text-[var(--br-pink)]">
                        {sp.value}
                      </code>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[var(--radius-card)] border border-[var(--br-navy)]/12 bg-[var(--br-white)] p-6">
                <h3 className="font-display text-xl font-semibold">
                  Border Radii
                </h3>
                <ul className="mt-4 space-y-3 text-sm">
                  {RADIUS_TOKENS.map((rad) => (
                    <li
                      key={rad.token}
                      className="flex items-center justify-between border-b border-[var(--br-navy)]/8 pb-2"
                    >
                      <span className="font-medium">{rad.name}</span>
                      <code className="font-mono text-xs text-[var(--br-pink)]">
                        {rad.value}
                      </code>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              <ProductMedia
                alt="Pistachio Crunch"
                accentColour="var(--br-pistachio)"
                badge="Signature"
                fallbackLabel="Isolated artwork pending"
              />
              <ProductMedia
                alt="Mississippi Mud"
                accentColour="var(--br-chocolate)"
                badge="Bestseller"
                fallbackLabel="Isolated artwork pending"
              />
            </div>
          </div>

          {/* 12-Col Grid Visualizer */}
          <div className="mt-10 grid grid-cols-4 gap-3 sm:grid-cols-6 lg:grid-cols-12">
            {Array.from({ length: 12 }).map((_, idx) => (
              <div
                key={idx}
                className="flex h-12 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--br-pink)]/12 font-mono text-xs font-semibold text-[var(--br-pink)]"
              >
                {idx + 1}
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-end">
            <SecondaryButton href="/" variant="outline-navy" showArrow={false}>
              <ArrowRight className="mr-1 h-4 w-4 rotate-180" />
              Back to Phase 01 Root
            </SecondaryButton>
          </div>
        </Container>
      </SectionWrapper>
    </div>
  );
}
