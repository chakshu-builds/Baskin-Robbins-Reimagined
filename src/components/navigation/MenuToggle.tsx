"use client";

import { forwardRef } from "react";

interface MenuToggleProps {
  isOpen: boolean;
  onToggle: () => void;
}

/**
 * Two-line hamburger toggle with 44px minimum touch target
 * and smooth transformation into an X close icon.
 */
export const MenuToggle = forwardRef<HTMLButtonElement, MenuToggleProps>(
  function MenuToggle({ isOpen, onToggle }, ref) {
    return (
      <button
        ref={ref}
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-overlay"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="relative inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[var(--hero-cream)] transition-colors duration-250 hover:text-[var(--hero-pink)] focus-visible:outline-2 focus-visible:outline-[var(--hero-cta)] focus-visible:outline-offset-2 lg:hidden"
      >
        <span className="relative flex h-4 w-[30px] flex-col justify-between">
          <span
            className={`block h-[2.5px] w-full rounded-full bg-current transition-transform duration-300 ease-out ${
              isOpen ? "translate-y-[6.75px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-[2.5px] w-full rounded-full bg-current transition-transform duration-300 ease-out ${
              isOpen ? "-translate-y-[6.75px] -rotate-45" : ""
            }`}
          />
        </span>
      </button>
    );
  }
);
