/**
 * Baskin Robbins — Provisional Design Tokens
 *
 * Derived from approved reference mockups (01-Hero through 09-Footer) and
 * the Master Project Brief. Replace provisional font families with verified
 * brand font files once supplied.
 */

export const BRAND_COLOURS = {
  signaturePink: "#F04E98",
  deepChocolate: "#4A2118",
  darkCocoa: "#2A120B",
  warmVanilla: "#FFF5E7",
  softStrawberry: "#FFD5E6",
  brandBlue: "#005DAA",
  darkNavy: "#142758",
  midnightNavy: "#08122E",
  white: "#FFFFFF",
  pistachio: "#DCE8BC",
  pistachioTint: "#E8F3DC",
  mango: "#FFD36A",
  lavender: "#DCCCF5",
  caramel: "#D99B68",
} as const;

export const COLOUR_SWATCHES = [
  {
    name: "Signature Pink",
    token: "--br-pink",
    hex: BRAND_COLOURS.signaturePink,
    role: "Primary CTA, script accents, active indicators, decorative bursts",
    textOn: "#FFFFFF",
  },
  {
    name: "Dark Navy",
    token: "--br-navy",
    hex: BRAND_COLOURS.darkNavy,
    role: "Primary text on light surfaces, dark pill buttons, footer wordmark",
    textOn: "#FFFFFF",
  },
  {
    name: "Midnight Navy",
    token: "--br-midnight",
    hex: BRAND_COLOURS.midnightNavy,
    role: "Hero stage background & deep atmospheric contrast",
    textOn: "#FFF5E7",
  },
  {
    name: "Warm Vanilla",
    token: "--br-vanilla",
    hex: BRAND_COLOURS.warmVanilla,
    role: "Editorial light backgrounds, light pill buttons on dark surfaces",
    textOn: "#142758",
  },
  {
    name: "Deep Chocolate",
    token: "--br-chocolate",
    hex: BRAND_COLOURS.deepChocolate,
    role: "Mississippi Mud & rich cocoa flavour showcase backgrounds",
    textOn: "#FFF5E7",
  },
  {
    name: "Soft Strawberry",
    token: "--br-strawberry",
    hex: BRAND_COLOURS.softStrawberry,
    role: "Offers featured card, playful badge pills, strawberry accents",
    textOn: "#142758",
  },
  {
    name: "Brand Blue",
    token: "--br-blue",
    hex: BRAND_COLOURS.brandBlue,
    role: "Secondary brand mark & heritage accents",
    textOn: "#FFFFFF",
  },
  {
    name: "Pistachio",
    token: "--br-pistachio",
    hex: BRAND_COLOURS.pistachio,
    role: "Dessert Studio backdrop & pistachio flavour highlights",
    textOn: "#142758",
  },
  {
    name: "Mango",
    token: "--br-mango",
    hex: BRAND_COLOURS.mango,
    role: "Shake Break promo surface & 31 heritage seal",
    textOn: "#142758",
  },
  {
    name: "Lavender",
    token: "--br-lavender",
    hex: BRAND_COLOURS.lavender,
    role: "Black Currant & moody berry flavour surfaces",
    textOn: "#142758",
  },
  {
    name: "Caramel",
    token: "--br-caramel",
    hex: BRAND_COLOURS.caramel,
    role: "Waffle cone, wafer, and caramel swirl accents",
    textOn: "#142758",
  },
  {
    name: "Pure White",
    token: "--br-white",
    hex: BRAND_COLOURS.white,
    role: "High-contrast text on dark/pink surfaces & crisp highlights",
    textOn: "#142758",
  },
] as const;

export const TYPOGRAPHY_SCALE = [
  {
    name: "Hero Display",
    token: "--text-hero",
    clamp: "clamp(3.25rem, 8vw + 1rem, 9.5rem)",
    range: "52px – 152px (Desktop target: 112–160px)",
    lineHeight: "0.92",
    tracking: "-0.03em",
    weight: "700",
    sample: "Scroll into the scoop.",
  },
  {
    name: "Section Display",
    token: "--text-display",
    clamp: "clamp(2.75rem, 5.8vw + 0.75rem, 7.25rem)",
    range: "44px – 116px (Desktop target: 84–120px)",
    lineHeight: "0.94",
    tracking: "-0.025em",
    weight: "700",
    sample: "Create your own.",
  },
  {
    name: "Secondary Heading",
    token: "--text-h2",
    clamp: "clamp(2rem, 3.2vw + 0.6rem, 4.25rem)",
    range: "32px – 68px (Desktop target: 48–72px)",
    lineHeight: "0.98",
    tracking: "-0.02em",
    weight: "600",
    sample: "Better together.",
  },
  {
    name: "Product Title",
    token: "--text-product",
    clamp: "clamp(1.5rem, 2vw + 0.5rem, 2.875rem)",
    range: "24px – 46px (Desktop target: 32–48px)",
    lineHeight: "1.05",
    tracking: "-0.015em",
    weight: "600",
    sample: "Mississippi Mud",
  },
  {
    name: "Body Copy",
    token: "--text-body",
    clamp: "clamp(1rem, 0.35vw + 0.9rem, 1.25rem)",
    range: "16px – 20px (Desktop target: 17–20px)",
    lineHeight: "1.55",
    tracking: "0em",
    weight: "400",
    sample:
      "Chocolate ice cream, fudgy brownie bites and ribbons of rich cocoa fudge.",
  },
  {
    name: "Small Label / Eyebrow",
    token: "--text-label",
    clamp: "clamp(0.75rem, 0.15vw + 0.7rem, 0.875rem)",
    range: "12px – 14px",
    lineHeight: "1.2",
    tracking: "0.14em",
    weight: "600",
    sample: "SIGNATURE FLAVOURS",
  },
] as const;

export const SPACING_TOKENS = [
  { name: "Section Y (Compact)", token: "--space-section-sm", value: "clamp(3.5rem, 6vw, 6rem)" },
  { name: "Section Y (Standard)", token: "--space-section-md", value: "clamp(5rem, 8.5vw, 8.5rem)" },
  { name: "Section Y (Editorial)", token: "--space-section-lg", value: "clamp(6.5rem, 11vw, 11rem)" },
  { name: "Container Gutter", token: "--gutter-x", value: "clamp(1.25rem, 5.5vw, 5.5rem)" },
  { name: "Grid Gap", token: "--grid-gap", value: "clamp(1rem, 2vw, 2rem)" },
] as const;

export const RADIUS_TOKENS = [
  { name: "Pill (Buttons & Badges)", token: "--radius-pill", value: "9999px" },
  { name: "Editorial Card", token: "--radius-card", value: "clamp(1.25rem, 2vw, 2rem)" },
  { name: "Subtle Surface", token: "--radius-sm", value: "0.75rem" },
] as const;
