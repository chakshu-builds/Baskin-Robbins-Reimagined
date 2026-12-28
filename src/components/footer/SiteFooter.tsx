"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUp } from "lucide-react";
import footerLinks from "@/data/footer-links.json";
import { scrollToSection } from "@/data/navigation";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { GSAP_EASES } from "@/lib/motion-config";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const NAV_GROUPS: Array<{
  heading: string;
  items: [string, string][];
}> = [
  { heading: "Explore", items: footerLinks.Explore as [string, string][] },
  { heading: "Play", items: footerLinks.Play as [string, string][] },
  { heading: "About", items: footerLinks.About as [string, string][] },
];

/**
 * Semantic Site Footer mounted outside <main> on warm vanilla #FFF5E7.
 * Features brand mark + social links, 3 navigation groups, Back to top pill,
 * oversized measured "baskin robbins" collage with layered photography, and external policy links.
 */
export function SiteFooter() {
  const footerRef = useRef<HTMLElement | null>(null);
  const collageRef = useRef<HTMLDivElement | null>(null);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);
  const [wordmarkFontPx, setWordmarkFontPx] = useState<number>(176);
  const prefersReduced = useReducedMotion();

  // Measure container width after fonts load so "baskin robbins" fits ~98% cleanly
  useEffect(() => {
    const collage = collageRef.current;
    const wordmark = wordmarkRef.current;
    if (!collage || !wordmark) return;

    const fitWordmark = () => {
      const containerWidth = collage.clientWidth;
      if (!containerWidth) return;
      const targetWidth = containerWidth * 0.97;
      const testSize = 100;
      wordmark.style.fontSize = `${testSize}px`;
      const measured = wordmark.scrollWidth || 1;
      const computed = Math.max(36, Math.floor((targetWidth / measured) * testSize));
      setWordmarkFontPx(computed);
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(fitWordmark);
    } else {
      fitWordmark();
    }

    const ro = new ResizeObserver(fitWordmark);
    ro.observe(collage);
    return () => ro.disconnect();
  }, []);

  // Scoped GSAP entrance (18px rise, soft stagger, rear product nudge)
  useIsomorphicLayoutEffect(() => {
    const el = footerRef.current;
    if (!el || prefersReduced) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll<HTMLElement>("[data-footer-reveal]");
      const rear = el.querySelectorAll<HTMLElement>("[data-footer-rear]");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 84%",
          once: true,
        },
      });

      tl.fromTo(
        items,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: GSAP_EASES.primaryOut,
          clearProps: "transform,opacity",
        },
        0
      );

      tl.fromTo(
        rear,
        { y: 22 },
        {
          y: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: GSAP_EASES.primaryOut,
          clearProps: "transform",
        },
        0.1
      );
    }, el);

    return () => ctx.revert();
  }, [prefersReduced]);

  const handleAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    scrollToSection(href, { focusTarget: true });
  };

  return (
    <footer
      id="site-footer"
      ref={footerRef}
      aria-label="Site footer"
      className="relative isolate w-full overflow-x-clip bg-[#FFF5E7] text-[#071638]"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-[5vw] sm:pt-8 sm:pb-10">
        {/* === TOP NAVIGATION ROW === */}
        <div
          data-footer-reveal
          className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between lg:gap-8"
        >
          {/* Brand + Back to top (mobile compact header row) */}
          <div className="flex items-start justify-between gap-4 lg:block">
            <div>
              <Image
                src="/assets/brand/BR-India.webp"
                alt="Baskin Robbins"
                width={3393}
                height={579}
                sizes="160px"
                className="h-7 w-auto object-contain sm:h-8"
              />

              {/* Social Links */}
              <div className="mt-4 flex items-center gap-2.5">
                {footerLinks.social.map(([label, href], idx) => {
                  const isYouTube = idx === 1 || /youtube/i.test(label);
                  return (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Baskin Robbins India on ${label} (opens in new tab)`}
                      className={`group/social relative inline-flex h-[44px] w-[44px] items-center justify-center overflow-hidden rounded-full border border-[#071638]/15 bg-white/85 text-[#071638] transition-[transform,color,background-color,border-color,box-shadow] duration-250 ease-out hover:-translate-y-[3px] hover:scale-[1.08] hover:border-transparent hover:text-white focus-visible:-translate-y-[3px] focus-visible:scale-[1.08] focus-visible:border-transparent focus-visible:text-white focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-2 ${
                        isYouTube
                          ? "hover:bg-[#FF0000] hover:shadow-[0_8px_18px_rgba(255,0,0,0.32)] focus-visible:bg-[#FF0000] focus-visible:shadow-[0_8px_18px_rgba(255,0,0,0.32)]"
                          : "hover:shadow-[0_8px_18px_rgba(221,42,123,0.34)] focus-visible:shadow-[0_8px_18px_rgba(221,42,123,0.34)]"
                      }`}
                    >
                      {!isYouTube && (
                        <span
                          aria-hidden="true"
                          style={{
                            background:
                              "linear-gradient(45deg, #F58529 0%, #DD2A7B 50%, #8134AF 82%, #515BD4 100%)",
                          }}
                          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-250 ease-out group-hover/social:opacity-100 group-focus-visible/social:opacity-100"
                        />
                      )}
                      {isYouTube ? (
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                          className="relative z-10 h-[22px] w-[22px]"
                        >
                          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
                        </svg>
                      ) : (
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                          className="relative z-10 h-[22px] w-[22px]"
                        >
                          <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5Zm9.5 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
                        </svg>
                      )}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Mobile Back to top */}
            <a
              href={footerLinks.backToTop}
              onClick={(e) => handleAnchor(e, footerLinks.backToTop)}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-[#071638] px-4 font-sans text-sm font-bold text-white transition-[transform,background-color] hover:bg-[#142758] focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-2 sm:px-5 lg:hidden"
            >
              <span>Back to top</span>
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* 3 Link Groups */}
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-5 gap-y-5 min-[375px]:grid-cols-3 min-[375px]:gap-x-3 sm:gap-10 lg:gap-14"
          >
            {NAV_GROUPS.map((group) => (
              <div key={group.heading} className="min-w-0">
                <h3 className="font-hero text-[19px] font-normal leading-tight tracking-[-0.01em] text-[#071638] md:text-[22px]">
                  {group.heading}
                </h3>
                <ul className="mt-2 space-y-0.5">
                  {group.items.map(([label, href]) => (
                    <li key={href}>
                      <a
                        href={href}
                        onClick={(e) => handleAnchor(e, href)}
                        className="inline-flex min-h-[44px] items-center py-1 font-sans text-[14px] font-medium leading-snug break-words text-[#071638]/85 transition-colors hover:text-[#FF087A] focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-2 md:text-[15px] lg:min-h-[34px]"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* Desktop Back to top */}
          <a
            href={footerLinks.backToTop}
            onClick={(e) => handleAnchor(e, footerLinks.backToTop)}
            className="hidden min-h-[46px] shrink-0 items-center gap-2 rounded-full bg-[#071638] px-6 font-sans text-[15px] font-bold text-white shadow-[0_8px_20px_rgba(7,22,56,0.16)] transition-[transform,background-color] duration-250 hover:scale-[1.03] hover:bg-[#142758] focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-2 active:scale-[0.97] lg:inline-flex"
          >
            <span>Back to top</span>
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <hr className="mt-7 border-[#071638]/20" />

        {/* === CENTRAL WORDMARK & LAYERED PHOTO COLLAGE === */}
        <div
          ref={collageRef}
          data-footer-reveal
          className="group relative mx-auto my-4 aspect-[1.5/1] w-full select-none md:my-6 md:aspect-[2.6/1]"
        >
          {/* Rear Photography Layer */}
          <div
            data-footer-rear
            aria-hidden="true"
            className="pointer-events-none absolute left-[2%] top-[2%] z-0 w-[40%] md:left-[5%] md:top-[5%] md:w-[34%]"
          >
            <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
              <Image
                src="/assets/signature/scoops/Very-Berry-Strawberry-Scoop.webp"
                alt=""
                width={1254}
                height={1254}
                sizes="(max-width: 768px) 40vw, 34vw"
                className="h-auto w-full object-contain drop-shadow-[0_14px_24px_rgba(7,22,56,0.12)]"
              />
            </div>
          </div>

          <div
            data-footer-rear
            aria-hidden="true"
            className="pointer-events-none absolute left-[40%] top-[2%] z-0 w-[24%] md:left-[41%] md:top-[4%] md:w-[21%]"
          >
            <div className="transition-transform duration-500 ease-out group-hover:translate-y-1">
              <Image
                src="/assets/footer/cherries.webp"
                alt=""
                width={1254}
                height={1254}
                sizes="(max-width: 768px) 24vw, 21vw"
                className="h-auto w-full object-contain drop-shadow-[0_12px_20px_rgba(7,22,56,0.14)]"
              />
            </div>
          </div>

          {/* Cone with overflow-hidden wrapper hiding tip behind pink letters while keeping crown uncropped */}
          <div
            data-footer-rear
            aria-hidden="true"
            className="pointer-events-none absolute left-[72%] top-[1%] z-0 h-[72%] w-[24%] overflow-hidden md:left-[73%] md:top-[1%] md:h-[76%] md:w-[20%]"
          >
            <div className="rotate-[26deg] transition-transform duration-500 ease-out group-hover:-translate-y-1">
              <Image
                src="/assets/footer/cone.webp"
                alt=""
                width={1024}
                height={1536}
                sizes="(max-width: 768px) 24vw, 20vw"
                className="h-auto w-full object-contain drop-shadow-[0_14px_22px_rgba(7,22,56,0.15)]"
              />
            </div>
          </div>

          {/* Oversized Decorative Campaign Wordmark ("baskin robbins") */}
          <div
            className="pointer-events-none absolute inset-x-0 top-[46%] z-10 flex -translate-y-1/2 justify-center md:top-[56%]"
            aria-label="baskin robbins"
          >
            <div
              ref={wordmarkRef}
              style={{ fontSize: `${wordmarkFontPx}px` }}
              className="inline-flex items-baseline whitespace-nowrap font-hero font-normal leading-[0.86] tracking-[-0.04em] [text-shadow:0_2px_0_rgba(255,245,231,0.52),0_12px_20px_rgba(7,22,56,0.16)]"
            >
              <span className="text-[#071638]">baskin</span>
              <span className="text-[#FF087A]">robbins</span>
            </div>
          </div>

          {/* Foreground Accents */}
          {/* Tilted Pink "Scoop joy!" Oval */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[2%] top-[60%] z-20 -rotate-[10deg] rounded-[50%] bg-[#FFA5CA] px-3 py-1.5 shadow-[0_10px_20px_rgba(7,22,56,0.14)] sm:px-5 sm:py-2.5 md:left-[5%] md:top-[66%]"
          >
            <span className="block font-script text-[16px] font-bold leading-none text-[#071638] sm:text-[26px] lg:text-[32px]">
              Scoop joy!
            </span>
          </div>

          {/* Yellow Scalloped 31 Badge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[1%] top-[30%] z-20 flex h-11 w-11 items-center justify-center sm:h-16 sm:w-16 md:right-[1%] md:top-[38%] lg:h-20 lg:w-20"
          >
            <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-[0_8px_14px_rgba(7,22,56,0.14)]">
              <path
                fill="#FFE06B"
                d="M50 3C57 3 61 9 67 11C73 13 80 11 85 16C90 21 88 28 90 34C92 40 97 44 97 50C97 56 92 60 90 66C88 72 90 79 85 84C80 89 73 87 67 89C61 91 57 97 50 97C43 97 39 91 33 89C27 87 20 89 15 84C10 79 12 72 10 66C8 60 3 56 3 50C3 44 8 40 10 34C12 28 10 21 15 16C20 11 27 13 33 11C39 9 43 3 50 3Z"
              />
            </svg>
            <span className="absolute font-hero text-[16px] font-normal text-[#071638] sm:text-[24px] lg:text-[30px]">
              31
            </span>
          </div>

          {/* Strawberry Half */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[32%] top-[59%] z-20 w-[15%] md:left-[20%] md:top-[64%] md:w-[15%]"
          >
            <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
              <Image
                src="/assets/offers/ingredients/strawberry-half.webp"
                alt=""
                width={392}
                height={422}
                sizes="(max-width: 768px) 15vw, 15vw"
                className="h-auto w-full object-contain drop-shadow-[0_12px_18px_rgba(7,22,56,0.2)]"
              />
            </div>
          </div>

          {/* Chocolate Curl */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[53%] top-[66%] z-20 hidden w-[14%] min-[360px]:block md:left-[52%] md:top-[68%] md:w-[14%]"
          >
            <div className="transition-transform duration-500 ease-out group-hover:translate-y-1">
              <Image
                src="/assets/footer/chocolate-curl.webp"
                alt=""
                width={497}
                height={384}
                sizes="14vw"
                className="h-auto w-full object-contain drop-shadow-[0_12px_18px_rgba(7,22,56,0.22)]"
              />
            </div>
          </div>

          {/* Brownie */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[69%] top-[67%] z-20 hidden w-[11%] min-[360px]:block md:left-[66%] md:top-[70%] md:w-[10%]"
          >
            <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
              <Image
                src="/assets/offers/ingredients/brownie.webp"
                alt=""
                width={480}
                height={467}
                sizes="10vw"
                className="h-auto w-full object-contain drop-shadow-[0_12px_18px_rgba(7,22,56,0.22)]"
              />
            </div>
          </div>
        </div>

        <hr className="border-[#071638]/20" />

        {/* === POLICY & ATTRIBUTION ROW === */}
        <div
          data-footer-reveal
          className="mt-4 flex flex-col items-center justify-between gap-3 text-center font-sans text-[13px] font-medium text-[#071638]/75 sm:flex-row sm:text-left"
        >
          <p>Independent redesign concept · Unofficial</p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            {footerLinks.external.map(([label, href]) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#FF087A] focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-2 sm:min-h-0"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
