import { getLenisInstance } from "@/lib/lenis";

export interface NavItem {
  id: string;
  label: string;
  href: string;
  available: boolean;
  phaseNote?: string;
}

export type PrimaryNavId = "home" | "flavours" | "dessert-studio" | "our-story";

/**
 * Primary desktop navigation links.
 */
export const NAV_ITEMS: NavItem[] = [
  {
    id: "home",
    label: "Home",
    href: "#hero",
    available: true,
  },
  {
    id: "flavours",
    label: "Flavours",
    href: "#signature-flavours",
    available: true,
  },
  {
    id: "dessert-studio",
    label: "Dessert Studio",
    href: "#dessert-studio",
    available: true,
  },
  {
    id: "our-story",
    label: "Our Story",
    href: "#our-story",
    available: true,
  },
];

/**
 * Secondary section links shown in the desktop hamburger menu
 * and combined with primary links on mobile.
 */
export const SECONDARY_NAV_ITEMS: NavItem[] = [
  {
    id: "bestsellers",
    label: "Our Bestsellers",
    href: "#bestsellers",
    available: true,
  },
  {
    id: "find-your-flavour",
    label: "Pick Your Mood",
    href: "#find-your-flavour",
    available: true,
  },
  {
    id: "offers-combos",
    label: "Offers & Combos",
    href: "#offers-combos",
    available: true,
  },
  {
    id: "our-process",
    label: "Our Process",
    href: "#our-process",
    available: true,
  },
  {
    id: "store-locator",
    label: "Store Locator",
    href: "#store-locator",
    available: true,
  },
];

export const ALL_NAV_ITEMS: NavItem[] = [...NAV_ITEMS, ...SECONDARY_NAV_ITEMS];

export const HERO_CTA_CONFIG = {
  label: "Taste the drop",
  href: "#signature-flavours",
  available: true,
} as const;

/**
 * Smoothly scrolls to an in-page section while respecting sticky header
 * offset and `prefers-reduced-motion`.
 */
export function scrollToSection(
  href: string,
  options?: { focusTarget?: boolean }
) {
  if (typeof window === "undefined" || !href.startsWith("#")) return;
  const target = document.querySelector<HTMLElement>(href);
  if (!target) return;

  const headerOffset = href === "#hero" ? 0 : 68;
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const targetTop = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - headerOffset
  );

  const lenis = getLenisInstance();
  if (lenis && !prefersReduced) {
    lenis.scrollTo(targetTop, { duration: 1.0 });
  } else {
    window.scrollTo({
      top: targetTop,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }

  if (options?.focusTarget) {
    const focusable =
      target.querySelector<HTMLElement>(
        'h1, h2, a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      ) ?? target;
    if (!focusable.hasAttribute("tabindex") && !focusable.matches("a, button")) {
      focusable.setAttribute("tabindex", "-1");
    }
    window.setTimeout(() => {
      focusable.focus({ preventScroll: true });
    }, prefersReduced ? 20 : 450);
  }
}
