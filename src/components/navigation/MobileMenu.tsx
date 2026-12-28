"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, X } from "lucide-react";
import {
  ALL_NAV_ITEMS,
  SECONDARY_NAV_ITEMS,
  scrollToSection,
  type NavItem,
} from "@/data/navigation";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { GSAP_EASES } from "@/lib/motion-config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getLenisInstance } from "@/lib/lenis";
import { NavLogo } from "@/components/navigation/NavLogo";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
  activeNavId?: string | null;
}

/**
 * Full-screen midnight navy navigation overlay with focus trap,
 * Escape key handling, background scroll lock, safe-area bottom padding,
 * GSAP entrance animation, and balanced link spacing.
 */
export function MobileMenu({
  isOpen,
  onClose,
  returnFocusRef,
  activeNavId = "home",
}: MobileMenuProps) {
  const prefersReduced = useReducedMotion();
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const returnFocusEl = returnFocusRef.current;
    document.body.style.overflow = "hidden";
    const lenis = getLenisInstance();
    lenis?.stop();

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const overlay = overlayRef.current;
    let ctx: gsap.Context | null = null;
    if (overlay && !prefersReduced) {
      ensureGsapRegistered();
      ctx = gsap.context(() => {
        gsap.fromTo(
          overlay,
          { opacity: 0, yPercent: -4 },
          {
            opacity: 1,
            yPercent: 0,
            duration: 0.38,
            ease: GSAP_EASES.primaryOut,
            clearProps: "transform,opacity",
          }
        );
        const links = overlay.querySelectorAll<HTMLElement>("[data-menu-item]");
        if (links.length) {
          gsap.fromTo(
            links,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.32,
              stagger: 0.04,
              delay: 0.05,
              ease: GSAP_EASES.primaryOut,
              clearProps: "transform,opacity",
            }
          );
        }
      }, overlay);
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && overlayRef.current) {
        const focusables = overlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      ctx?.revert();
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
      returnFocusEl?.focus();
    };
  }, [isOpen, onClose, returnFocusRef, prefersReduced]);

  const handleItemClick = (item: NavItem) => {
    if (!item.available) return;
    onClose();
    window.setTimeout(() => {
      scrollToSection(item.href);
    }, 60);
  };

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      id="mobile-navigation-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[var(--hero-deep-navy)] px-6 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-[var(--hero-cream)] sm:px-10 md:px-14"
    >
      {/* Top Bar */}
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-[var(--hero-divider)] pb-4">
        <NavLogo compact />
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 text-[var(--hero-cream)] transition-colors hover:border-[var(--hero-pink)] hover:text-[var(--hero-pink)]"
        >
          <X className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
        </button>
      </div>

      {/* Balanced Display Links: Secondary sections on desktop, full list on mobile */}
      <nav aria-label="Menu navigation" className="my-auto py-8">
        <ul className="hidden space-y-5 lg:block">
          {SECONDARY_NAV_ITEMS.map((item) => (
            <li key={item.id} data-menu-item>
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleItemClick(item);
                }}
                aria-current={item.id === activeNavId ? "location" : undefined}
                className="group inline-flex items-baseline gap-3.5 font-hero text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] tracking-[-0.02em] transition-colors duration-250 hover:text-[var(--hero-pink)]"
              >
                <span
                  className={
                    item.id === activeNavId
                      ? "text-[var(--hero-pink)] underline decoration-[var(--hero-pink)] underline-offset-8"
                      : "text-[var(--hero-cream)] group-hover:text-[var(--hero-pink)]"
                  }
                >
                  {item.label}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <ul className="space-y-3.5 sm:space-y-4 lg:hidden">
          {ALL_NAV_ITEMS.map((item) => (
            <li key={item.id} data-menu-item>
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleItemClick(item);
                }}
                aria-current={item.id === activeNavId ? "location" : undefined}
                className="group inline-flex items-baseline gap-3.5 font-hero text-[clamp(1.75rem,6.5vw,3.25rem)] leading-[1.04] tracking-[-0.02em] transition-colors duration-250 hover:text-[var(--hero-pink)]"
              >
                <span
                  className={
                    item.id === activeNavId
                      ? "text-[var(--hero-pink)] underline decoration-[var(--hero-pink)] underline-offset-8"
                      : "text-[var(--hero-cream)] group-hover:text-[var(--hero-pink)]"
                  }
                >
                  {item.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom Order CTA */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-[var(--hero-divider)] pt-5">
        <p className="font-sans text-sm text-[var(--hero-cream)]/75">
          31 Flavours · Crafted for Scoop Joy
        </p>
        <a
          href="https://baskinrobbins.dotpe.in/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Order online on Baskin Robbins India (opens in new tab)"
          onClick={onClose}
          className="inline-flex h-[52px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[var(--hero-cta)] px-7 font-sans text-base font-bold text-white transition-colors hover:bg-[var(--hero-cta-hover)]"
        >
          <span>Order</span>
          <ArrowRight className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
