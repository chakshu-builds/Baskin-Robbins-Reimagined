import type { ReactNode } from "react";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  /** Optional expressive handwritten pink accent word with swash underline */
  accent?: string;
  subtitle?: string;
  size?: "hero" | "display" | "secondary";
  tone?: "dark" | "light";
  align?: "left" | "center";
  animate?: boolean;
  className?: string;
  children?: ReactNode;
}

const SIZE_CLASSES = {
  hero: "text-[length:var(--text-hero)] leading-[0.92] tracking-[-0.03em]",
  display: "text-[length:var(--text-display)] leading-[0.94] tracking-[-0.025em]",
  secondary: "text-[length:var(--text-h2)] leading-[0.98] tracking-[-0.02em]",
};

/**
 * Art-directed Baskin Robbins section heading combining eyebrow rule,
 * rounded Fredoka display headline, optional pink script accent, and subtitle.
 */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  subtitle,
  size = "display",
  tone = "dark",
  align = "left",
  animate = true,
  className = "",
  children,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const headingColor =
    tone === "light" ? "text-[var(--br-vanilla)]" : "text-[var(--br-navy)]";
  const subtitleColor =
    tone === "light" ? "text-[var(--br-vanilla)]/80" : "text-[var(--br-navy)]/75";
  const eyebrowColor =
    tone === "light" ? "text-[var(--br-vanilla)]/85" : "text-[var(--br-navy)]/85";

  return (
    <div
      className={`space-y-4 ${isCenter ? "mx-auto text-center" : "text-left"} ${className}`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-3 text-[length:var(--text-label)] font-semibold tracking-[0.14em] uppercase ${eyebrowColor}`}
        >
          <span
            aria-hidden="true"
            className="inline-block h-[2px] w-7 rounded-full bg-[var(--br-pink)]"
          />
          <span>{eyebrow}</span>
          {isCenter && (
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-7 rounded-full bg-[var(--br-pink)]"
            />
          )}
        </div>
      )}

      <div className={`font-display font-bold ${SIZE_CLASSES[size]} ${headingColor}`}>
        {animate ? (
          <SplitTextReveal
            text={title}
            as={size === "hero" ? "h1" : "h2"}
            triggerOnScroll={size !== "hero"}
          />
        ) : size === "hero" ? (
          <h1>{title}</h1>
        ) : (
          <h2>{title}</h2>
        )}

        {accent && (
          <span className="relative mt-1 inline-block font-script text-[1.08em] font-bold text-[var(--br-pink)]">
            {accent}
            <svg
              aria-hidden="true"
              viewBox="0 0 220 18"
              fill="none"
              className="mt-0.5 h-3 w-full text-[var(--br-pink)]"
              preserveAspectRatio="none"
            >
              <path
                d="M4 13C55 4 148 3 216 9"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        )}
      </div>

      {subtitle && (
        <p
          className={`max-w-xl text-[length:var(--text-body)] leading-relaxed ${
            isCenter ? "mx-auto" : ""
          } ${subtitleColor}`}
        >
          {subtitle}
        </p>
      )}

      {children}
    </div>
  );
}
