"use client";

import type { ReactNode } from "react";

export type IconButtonVariant = "navy" | "vanilla" | "pink" | "subtle";

interface IconButtonProps {
  children: ReactNode;
  ariaLabel: string;
  onClick?: () => void;
  variant?: IconButtonVariant;
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<IconButtonVariant, string> = {
  navy: "bg-[var(--br-navy)] text-[var(--br-white)] hover:bg-[var(--br-midnight)]",
  vanilla: "bg-[var(--br-vanilla)] text-[var(--br-navy)] hover:bg-[var(--br-white)]",
  pink: "bg-[var(--br-pink)] text-[var(--br-white)] hover:bg-[var(--br-pink-hover)]",
  subtle:
    "border border-[var(--br-navy)]/20 bg-transparent text-[var(--br-navy)] hover:border-[var(--br-pink)] hover:text-[var(--br-pink)]",
};

const SIZE_CLASSES = {
  sm: "h-9 w-9",
  md: "h-11 w-11",
  lg: "h-13 w-13",
};

/**
 * Circular icon control for carousel navigation, undo/reset, and modal triggers.
 */
export function IconButton({
  children,
  ariaLabel,
  onClick,
  variant = "subtle",
  size = "md",
  disabled = false,
  className = "",
}: IconButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`inline-flex cursor-pointer items-center justify-center rounded-full transition-[transform,color,background-color,border-color] duration-200 ease-out hover:scale-[1.06] active:scale-[0.94] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100 motion-reduce:transform-none ${SIZE_CLASSES[size]} ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
