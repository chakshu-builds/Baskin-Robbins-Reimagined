"use client";

import type { ReactNode } from "react";
import Link from "next/link";

interface AnimatedLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
  external?: boolean;
}

/**
 * Navigation and editorial link with a crisp sliding underline on hover.
 */
export function AnimatedLink({
  href,
  children,
  className = "",
  tone = "dark",
  external = false,
}: AnimatedLinkProps) {
  const textTone =
    tone === "light" ? "text-[var(--br-vanilla)]" : "text-[var(--br-navy)]";

  const sharedClasses = `group relative inline-flex items-center py-1 text-[length:var(--text-nav)] font-medium tracking-[-0.01em] transition-colors duration-250 hover:text-[var(--br-pink)] ${textTone} ${className}`;

  const underline = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-right scale-x-0 rounded-full bg-[var(--br-pink)] transition-transform duration-300 ease-out group-hover:origin-left group-hover:scale-x-100"
    />
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={sharedClasses}
      >
        <span>{children}</span>
        {underline}
      </a>
    );
  }

  return (
    <Link href={href} className={sharedClasses}>
      <span>{children}</span>
      {underline}
    </Link>
  );
}
