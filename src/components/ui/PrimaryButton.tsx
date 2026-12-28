"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type PrimaryButtonVariant = "pink" | "navy" | "vanilla";

interface PrimaryButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: PrimaryButtonVariant;
  showArrow?: boolean;
  icon?: ReactNode;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  className?: string;
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<PrimaryButtonVariant, string> = {
  pink: "bg-[var(--br-pink)] text-[var(--br-white)] hover:bg-[var(--br-pink-hover)]",
  navy: "bg-[var(--br-navy)] text-[var(--br-white)] hover:bg-[var(--br-midnight)]",
  vanilla: "bg-[var(--br-vanilla)] text-[var(--br-navy)] hover:bg-[var(--br-white)]",
};

/**
 * Signature pill CTA button with tactile CSS hover/tap micro-interaction.
 */
export function PrimaryButton({
  children,
  href,
  onClick,
  variant = "pink",
  showArrow = true,
  icon,
  disabled = false,
  type = "button",
  className = "",
  ariaLabel,
}: PrimaryButtonProps) {
  const sharedClasses = `group inline-flex cursor-pointer select-none items-center justify-center gap-2.5 rounded-[var(--radius-pill)] px-7 py-3.5 text-[length:var(--text-btn)] font-semibold tracking-[-0.01em] transition-[transform,color,background-color] duration-250 ease-out hover:scale-[1.025] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:scale-100 motion-reduce:transform-none ${VARIANT_CLASSES[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {icon ? (
        <span className="inline-flex items-center transition-transform duration-300 group-hover:translate-x-0.5">
          {icon}
        </span>
      ) : showArrow ? (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
          strokeWidth={2.4}
          aria-hidden="true"
        />
      ) : null}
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
