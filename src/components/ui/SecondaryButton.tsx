"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type SecondaryButtonVariant =
  | "outline-navy"
  | "outline-light"
  | "ghost-navy"
  | "ghost-light";

interface SecondaryButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: SecondaryButtonVariant;
  showArrow?: boolean;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  className?: string;
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<SecondaryButtonVariant, string> = {
  "outline-navy":
    "border border-[var(--br-navy)]/25 text-[var(--br-navy)] hover:border-[var(--br-navy)] hover:bg-[var(--br-navy)]/5",
  "outline-light":
    "border border-[var(--br-vanilla)]/35 text-[var(--br-vanilla)] hover:border-[var(--br-vanilla)] hover:bg-[var(--br-vanilla)]/10",
  "ghost-navy":
    "text-[var(--br-navy)] underline decoration-[var(--br-navy)]/40 underline-offset-4 hover:decoration-[var(--br-pink)]",
  "ghost-light":
    "text-[var(--br-vanilla)] underline decoration-[var(--br-vanilla)]/40 underline-offset-4 hover:decoration-[var(--br-pink)]",
};

/**
 * Secondary pill or editorial text action button.
 */
export function SecondaryButton({
  children,
  href,
  onClick,
  variant = "outline-navy",
  showArrow = true,
  disabled = false,
  type = "button",
  className = "",
  ariaLabel,
}: SecondaryButtonProps) {
  const isGhost = variant.startsWith("ghost");

  const sharedClasses = `group inline-flex cursor-pointer select-none items-center justify-center gap-2 ${
    isGhost ? "px-2 py-1.5" : "rounded-[var(--radius-pill)] px-6 py-3"
  } text-[length:var(--text-btn)] font-semibold tracking-[-0.01em] transition-[transform,color,background-color,border-color] duration-250 ease-out hover:scale-[1.02] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:scale-100 motion-reduce:transform-none ${VARIANT_CLASSES[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
          strokeWidth={2.2}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href && !disabled) {
    return (
      <Link href={href} className={sharedClasses} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={sharedClasses}
    >
      {content}
    </button>
  );
}
