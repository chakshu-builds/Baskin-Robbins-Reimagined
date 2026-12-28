/**
 * Baskin Robbins — Global Motion Configuration
 *
 * Provisional timings and easings aligned with the Master Project Brief.
 * GSAP + ScrollTrigger own scroll choreography and orchestrated timelines.
 * Motion for React is reserved for isolated component micro-interactions.
 */

export const MOTION_TIMINGS = {
  micro: 0.24, // 180–300ms
  button: 0.32, // 250–450ms
  textReveal: 0.8, // 650–950ms
  productEntrance: 1.1, // 900–1400ms
  sectionTransition: 1.25, // 1000–1600ms
} as const;

export const GSAP_EASES = {
  primaryOut: "power3.out",
  dramaticOut: "power4.out",
  expoOut: "expo.out",
  smoothInOut: "power2.inOut",
  softElastic: "elastic.out(1, 0.72)",
} as const;

/**
 * Cubic-bezier equivalents for CSS & Motion for React transitions
 * so Motion and GSAP share the exact same motion feel without
 * ever animating the same property simultaneously.
 */
export const MOTION_EASES = {
  power3Out: [0.215, 0.61, 0.355, 1] as const,
  power4Out: [0.16, 1, 0.3, 1] as const,
  expoOut: [0.19, 1, 0.22, 1] as const,
  power2InOut: [0.45, 0, 0.55, 1] as const,
};

export const LENIS_CONFIG = {
  lerp: 0.09,
  smoothWheel: true,
  wheelMultiplier: 0.95,
  touchMultiplier: 1.0,
} as const;
