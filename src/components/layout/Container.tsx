import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer" | "nav";
  /** Allows full-bleed product compositions while preserving semantic wrapper */
  bleed?: boolean;
}

/**
 * Responsive editorial container enforcing max-width (1600px) and
 * fluid outer gutters (5-7vw desktop, 5vw tablet, 20-24px mobile).
 */
export function Container({
  children,
  className = "",
  as: Component = "div",
  bleed = false,
}: ContainerProps) {
  return (
    <Component
      className={`mx-auto w-full ${
        bleed
          ? "max-w-none px-0"
          : "max-w-[var(--max-content-width)] px-[var(--gutter-x)]"
      } ${className}`}
    >
      {children}
    </Component>
  );
}
