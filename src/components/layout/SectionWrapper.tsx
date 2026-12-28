import type { ReactNode } from "react";

export type SectionTheme =
  | "vanilla"
  | "navy"
  | "chocolate"
  | "pistachio"
  | "strawberry"
  | "mango"
  | "lavender";

export type SectionPadding = "none" | "sm" | "md" | "lg";

interface SectionWrapperProps {
  children: ReactNode;
  id?: string;
  theme?: SectionTheme;
  padding?: SectionPadding;
  className?: string;
  ariaLabel?: string;
}

const THEME_CLASSES: Record<SectionTheme, string> = {
  vanilla: "bg-[var(--br-vanilla)] text-[var(--br-navy)]",
  navy: "bg-[var(--br-midnight)] text-[var(--br-vanilla)]",
  chocolate: "bg-[var(--br-dark-cocoa)] text-[var(--br-vanilla)]",
  pistachio: "bg-[var(--br-pistachio-tint)] text-[var(--br-navy)]",
  strawberry: "bg-[var(--br-strawberry)] text-[var(--br-navy)]",
  mango: "bg-[var(--br-mango)] text-[var(--br-navy)]",
  lavender: "bg-[var(--br-lavender)] text-[var(--br-navy)]",
};

const PADDING_CLASSES: Record<SectionPadding, string> = {
  none: "py-0",
  sm: "py-[var(--space-section-sm)]",
  md: "py-[var(--space-section-md)]",
  lg: "py-[var(--space-section-lg)]",
};

/**
 * Controlled section surface wrapper. Each section maintains its own
 * palette and vertical rhythm without leaking simultaneous colours.
 */
export function SectionWrapper({
  children,
  id,
  theme = "vanilla",
  padding = "md",
  className = "",
  ariaLabel,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`relative w-full overflow-x-clip transition-colors duration-700 ${THEME_CLASSES[theme]} ${PADDING_CLASSES[padding]} ${className}`}
    >
      {children}
    </section>
  );
}
