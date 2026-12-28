"use client";

import Image from "next/image";
import Link from "next/link";

interface NavLogoProps {
  compact?: boolean;
}

/**
 * Official horizontal Baskin Robbins India logo with compact warm-cream
 * backing for crisp contrast against the midnight-navy header.
 */
export function NavLogo({ compact = false }: NavLogoProps) {
  return (
    <Link
      href="/"
      aria-label="Baskin Robbins Home"
      className="group inline-flex min-w-0 shrink items-center select-none focus-visible:outline-2 focus-visible:outline-[var(--hero-cta)] focus-visible:outline-offset-4"
    >
      <span
        className={`inline-flex items-center rounded-full bg-[var(--hero-cream)] px-2.5 py-1.5 shadow-sm transition-[transform,box-shadow] duration-250 ease-out group-hover:-rotate-[2.5deg] group-hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none sm:px-3.5 sm:py-1.5 ${
          compact ? "w-[128px]" : "w-[128px] sm:w-[168px] lg:w-[185px]"
        }`}
      >
        <Image
          src="/assets/brand/BR-India.webp"
          alt="Baskin Robbins"
          width={3393}
          height={579}
          priority
          sizes="(max-width: 639px) 128px, (max-width: 1023px) 168px, 185px"
          className="h-auto w-full object-contain"
        />
      </span>
    </Link>
  );
}
