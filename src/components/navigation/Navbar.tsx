"use client";

import { useCallback, useRef, useState } from "react";
import { NAV_ITEMS, type PrimaryNavId } from "@/data/navigation";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { NavLogo } from "@/components/navigation/NavLogo";
import { NavLink } from "@/components/navigation/NavLink";
import { MenuToggle } from "@/components/navigation/MenuToggle";
import { MobileMenu } from "@/components/navigation/MobileMenu";

/**
 * Integrated hero navigation bar (80-96px desktop, 64-76px mobile).
 * Transitions into a compact sticky header when scrolling past the hero.
 */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(true);
  const [activeNavId, setActiveNavId] = useState<PrimaryNavId | null>("home");
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useIsomorphicLayoutEffect(() => {
    const updateActive = () => {
      const y = window.scrollY;
      setIsScrolled(y > 48);

      const sf = document.getElementById("signature-flavours");
      const bs = document.getElementById("bestsellers");
      const studio = document.getElementById("dessert-studio");
      const mood = document.getElementById("find-your-flavour");
      const offers = document.getElementById("offers-combos");
      const story = document.getElementById("our-story");
      const process = document.getElementById("our-process");
      const locator = document.getElementById("store-locator");
      const footer = document.getElementById("site-footer");

      if (
        (footer && footer.getBoundingClientRect().top <= 260) ||
        (locator && locator.getBoundingClientRect().top <= 220) ||
        (process && process.getBoundingClientRect().top <= 220)
      ) {
        setActiveNavId(null);
      } else if (story && story.getBoundingClientRect().top <= 220) {
        setActiveNavId("our-story");
      } else if (
        (offers && offers.getBoundingClientRect().top <= 220) ||
        (mood && mood.getBoundingClientRect().top <= 220)
      ) {
        setActiveNavId(null);
      } else if (studio && studio.getBoundingClientRect().top <= 220) {
        setActiveNavId("dessert-studio");
      } else if (bs && bs.getBoundingClientRect().top <= 220) {
        setActiveNavId(null);
      } else if (sf && sf.getBoundingClientRect().top <= 220) {
        setActiveNavId("flavours");
      } else {
        setActiveNavId("home");
      }
    };
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    window.addEventListener("pageshow", updateActive, { passive: true });
    window.addEventListener("hashchange", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
      window.removeEventListener("pageshow", updateActive);
      window.removeEventListener("hashchange", updateActive);
    };
  }, []);

  return (
    <>
      <header
        data-hero-nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-[rgba(2,13,41,0.9)] backdrop-blur-md"
            : "bg-gradient-to-b from-[rgba(2,13,41,0.72)] via-[rgba(2,13,41,0.32)] to-transparent"
        }`}
      >
        <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-[4.2vw]">
          <div
            className={`relative flex items-center justify-between gap-3 border-b border-[var(--hero-divider)] transition-[height] duration-300 ${
              isScrolled
                ? "h-[64px] md:h-[68px]"
                : "h-[68px] md:h-[80px]"
            }`}
          >
            {/* Left Group: Official Horizontal BR-India Logo */}
            <NavLogo />

            {/* Center Group: Desktop Navigation Links (visually centered in viewport) */}
            <nav
              aria-label="Primary"
              className="hidden items-center gap-7 lg:absolute lg:left-1/2 lg:flex lg:-translate-x-1/2 xl:gap-11"
            >
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.id}
                  item={item}
                  isActive={item.id === activeNavId}
                />
              ))}
            </nav>

            {/* Right Group: Pink Order Pill + Two-line Hamburger */}
            <div className="flex shrink-0 items-center gap-2.5 sm:gap-5">
              <a
                href="https://baskinrobbins.dotpe.in/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Order online on Baskin Robbins India (opens in new tab)"
                className="inline-flex h-[40px] min-w-[84px] cursor-pointer items-center justify-center rounded-full bg-[var(--hero-cta)] px-5 font-sans text-[15px] font-bold text-white transition-[transform,background-color] duration-250 ease-out hover:scale-[1.03] hover:bg-[var(--hero-cta-hover)] active:scale-[0.97] motion-reduce:transform-none sm:h-[48px] sm:min-w-[116px] sm:px-7 sm:text-[17px]"
              >
                Order
              </a>

              <MenuToggle
                ref={toggleRef}
                isOpen={menuOpen}
                onToggle={() => setMenuOpen((prev) => !prev)}
              />
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={menuOpen}
        onClose={closeMenu}
        returnFocusRef={toggleRef}
        activeNavId={activeNavId}
      />
    </>
  );
}
