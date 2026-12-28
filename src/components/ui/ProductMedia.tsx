import type { ReactNode } from "react";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

interface ProductMediaProps {
  src?: string;
  alt: string;
  aspectClass?: string;
  priority?: boolean;
  fallbackLabel?: string;
  accentColour?: string;
  badge?: string;
  children?: ReactNode;
  className?: string;
}

/**
 * Art-directed product media frame. Renders verified product photography when
 * available, or a clean editorial placeholder frame when isolated assets are pending.
 */
export function ProductMedia({
  src,
  alt,
  aspectClass = "aspect-square",
  priority = false,
  fallbackLabel = "Product asset pending",
  accentColour = "var(--br-pink)",
  badge,
  children,
  className = "",
}: ProductMediaProps) {
  return (
    <figure className={`relative w-full ${className}`}>
      {src ? (
        <ResponsiveImage
          src={src}
          alt={alt}
          aspectClass={aspectClass}
          priority={priority}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={`relative flex w-full flex-col items-center justify-center overflow-hidden rounded-[var(--radius-card)] border border-current/15 bg-current/[0.04] p-6 text-center ${aspectClass}`}
        >
          <span
            aria-hidden="true"
            className="mb-3 h-14 w-14 rounded-full opacity-85"
            style={{ backgroundColor: accentColour }}
          />
          <span className="font-display text-lg font-semibold tracking-tight">
            {alt}
          </span>
          <span className="mt-1 text-xs uppercase tracking-[0.14em] opacity-65">
            {fallbackLabel}
          </span>
        </div>
      )}

      {badge && (
        <span className="absolute top-4 left-4 rounded-[var(--radius-pill)] bg-[var(--br-pink)] px-3.5 py-1 text-xs font-semibold tracking-wide text-[var(--br-white)]">
          {badge}
        </span>
      )}

      {children}
    </figure>
  );
}
