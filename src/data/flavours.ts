export interface FlavourIngredient {
  src: string;
  x: number;
  y: number;
  width: number;
  rotation: number;
}

export interface FlavourLighting {
  /** 4-stop background vignette (center -> mid -> outer -> edge) */
  vignette: [string, string, string, string];
  /** 4-stop large backlight behind the scoop */
  backlight: [string, string, string, string];
  /** 3-stop illuminated floor pool beneath the scoop */
  floor: [string, string, string];
  /** 3-stop contact shadow */
  shadow: [string, string, string];
}

export interface SignatureFlavour {
  id: string;
  title: string;
  accent: string;
  fullName: string;
  scoop: string;
  scoopScale?: number;
  scoopOffset?: { x: number; y: number };
  ingredients: FlavourIngredient[];
  base: string;
  glow: string;
  highlight: string;
  lighting: FlavourLighting;
  description: string;
  tastingNote: string;
}

/**
 * Signature Flavours dataset aligned with Signature-Flavours/manifest.json.
 * Creative editorial copy only — not verified nutrition, ingredients, or prices.
 */
export const SIGNATURE_FLAVOURS: SignatureFlavour[] = [
  {
    id: "mississippi-mud",
    title: "Mississippi",
    accent: "Mud",
    fullName: "Mississippi Mud",
    scoop: "/images/signature-flavours/mississippi-mud.webp",
    scoopScale: 1.03,
    scoopOffset: { x: 1.4, y: -0.4 },
    ingredients: [
      { src: "/assets/signature/brownie.webp", x: 11, y: 22, width: 11, rotation: -25 },
      { src: "/assets/signature/curl-b.webp", x: 86, y: 20, width: 11, rotation: 9 },
      { src: "/assets/signature/curl-a.webp", x: 11, y: 49, width: 15, rotation: -22 },
      { src: "/assets/signature/chocolate.webp", x: 89, y: 48, width: 13, rotation: -35 },
      { src: "/assets/signature/brownie.webp", x: 85, y: 75, width: 13, rotation: -10 },
      { src: "/assets/signature/shards.webp", x: 15, y: 76, width: 9, rotation: 17 },
      { src: "/assets/signature/shards.webp", x: 78, y: 85, width: 5, rotation: -25 },
    ],
    base: "#140603",
    glow: "#ae5327",
    highlight: "#ff82ab",
    lighting: {
      vignette: ["#6E351A", "#441E0E", "#2A1007", "#140603"],
      backlight: [
        "rgba(255,186,118,0.90)",
        "rgba(224,132,68,0.75)",
        "rgba(174,83,39,0.52)",
        "rgba(125,52,20,0.24)",
      ],
      floor: [
        "rgba(248,166,98,0.90)",
        "rgba(198,108,52,0.62)",
        "rgba(142,66,26,0.24)",
      ],
      shadow: [
        "rgba(16,4,1,0.95)",
        "rgba(24,7,2,0.80)",
        "rgba(32,10,4,0.42)",
      ],
    },
    description: "Fudgy brownie bites and ribbons of dark chocolate.",
    tastingNote:
      "A rich cocoa scoop with soft brownie centres and a glossy fudge swirl.",
  },
  {
    id: "very-berry-strawberry",
    title: "Very Berry",
    accent: "Strawberry",
    fullName: "Very Berry Strawberry",
    scoop: "/images/signature-flavours/very-berry-strawberry.webp",
    scoopScale: 1.03,
    scoopOffset: { x: 1.2, y: -0.2 },
    ingredients: [
      { src: "/assets/signature/strawberry.webp", x: 11, y: 22, width: 11, rotation: -25 },
      { src: "/assets/signature/strawberry-slice.webp", x: 86, y: 20, width: 11, rotation: 9 },
      { src: "/assets/signature/strawberry-half.webp", x: 11, y: 49, width: 15, rotation: -22 },
      { src: "/assets/signature/strawberry-bits.webp", x: 89, y: 48, width: 13, rotation: -35 },
      { src: "/assets/signature/strawberry-slice.webp", x: 85, y: 75, width: 13, rotation: -10 },
      { src: "/assets/signature/strawberry-bits.webp", x: 15, y: 76, width: 9, rotation: 17 },
      { src: "/assets/signature/strawberry-bits.webp", x: 78, y: 85, width: 5, rotation: -25 },
    ],
    base: "#24030E",
    glow: "#ec5166",
    highlight: "#ffc2dc",
    lighting: {
      vignette: ["#9E2449", "#6B1330", "#44091D", "#24030E"],
      backlight: [
        "rgba(255,168,196,0.92)",
        "rgba(242,102,142,0.78)",
        "rgba(214,62,102,0.52)",
        "rgba(168,36,72,0.24)",
      ],
      floor: [
        "rgba(255,148,184,0.92)",
        "rgba(228,82,126,0.62)",
        "rgba(178,46,84,0.24)",
      ],
      shadow: [
        "rgba(22,2,8,0.95)",
        "rgba(34,4,14,0.80)",
        "rgba(46,6,20,0.42)",
      ],
    },
    description: "Ripe strawberries folded into silky pink ice cream.",
    tastingNote:
      "Bright berry pieces give each creamy spoonful a little tang.",
  },
  {
    id: "cotton-candy",
    title: "Cotton",
    accent: "Candy",
    fullName: "Cotton Candy",
    scoop: "/images/signature-flavours/cotton-candy.webp",
    scoopScale: 1,
    scoopOffset: { x: 0.4, y: 0 },
    ingredients: [
      { src: "/assets/signature/pink.webp", x: 11, y: 22, width: 11, rotation: -25 },
      { src: "/assets/signature/blue.webp", x: 86, y: 20, width: 11, rotation: 9 },
      { src: "/assets/signature/crystals.webp", x: 11, y: 49, width: 15, rotation: -22 },
      { src: "/assets/signature/pink.webp", x: 89, y: 48, width: 13, rotation: -35 },
      { src: "/assets/signature/blue.webp", x: 85, y: 75, width: 13, rotation: -10 },
      { src: "/assets/signature/crystals.webp", x: 15, y: 76, width: 9, rotation: 17 },
      { src: "/assets/signature/crystals.webp", x: 78, y: 85, width: 5, rotation: -25 },
    ],
    base: "#17082B",
    glow: "#b471d9",
    highlight: "#ffb9ee",
    lighting: {
      vignette: ["#6B3FA0", "#482474", "#2D144E", "#17082B"],
      backlight: [
        "rgba(255,176,232,0.92)",
        "rgba(176,162,255,0.78)",
        "rgba(138,146,245,0.52)",
        "rgba(112,92,205,0.24)",
      ],
      floor: [
        "rgba(246,162,232,0.90)",
        "rgba(154,168,255,0.62)",
        "rgba(116,110,216,0.24)",
      ],
      shadow: [
        "rgba(12,4,24,0.95)",
        "rgba(20,8,36,0.80)",
        "rgba(28,12,48,0.42)",
      ],
    },
    description: "Pink and blue swirls of spun sugar.",
    tastingNote:
      "A fluffy fairground favourite with a sweet, creamy finish.",
  },
  {
    id: "mint-chocolate-chip",
    title: "Mint Chocolate",
    accent: "Chip",
    fullName: "Mint Chocolate Chip",
    scoop: "/images/signature-flavours/mint-chocolate-chip.webp",
    scoopScale: 1.03,
    scoopOffset: { x: 1.2, y: -0.6 },
    ingredients: [
      { src: "/assets/signature/mint-sprig.webp", x: 11, y: 22, width: 11, rotation: -25 },
      { src: "/assets/signature/chocolate.webp", x: 86, y: 20, width: 11, rotation: 9 },
      { src: "/assets/signature/shards.webp", x: 11, y: 49, width: 15, rotation: -22 },
      { src: "/assets/signature/mint-leaf.webp", x: 89, y: 48, width: 13, rotation: -35 },
      { src: "/assets/signature/curl-b.webp", x: 85, y: 75, width: 13, rotation: -10 },
      { src: "/assets/signature/chips.webp", x: 15, y: 76, width: 9, rotation: 17 },
      { src: "/assets/signature/chips.webp", x: 78, y: 85, width: 5, rotation: -25 },
    ],
    base: "#041914",
    glow: "#319878",
    highlight: "#91ffd1",
    lighting: {
      vignette: ["#1E6B58", "#114A3B", "#093026", "#041914"],
      backlight: [
        "rgba(156,255,222,0.92)",
        "rgba(84,224,182,0.78)",
        "rgba(44,176,138,0.52)",
        "rgba(28,132,102,0.24)",
      ],
      floor: [
        "rgba(138,255,214,0.92)",
        "rgba(66,208,164,0.62)",
        "rgba(34,154,118,0.24)",
      ],
      shadow: [
        "rgba(1,16,12,0.95)",
        "rgba(3,24,18,0.80)",
        "rgba(5,32,24,0.42)",
      ],
    },
    description: "Garden mint and crisp dark chocolate flakes.",
    tastingNote:
      "Cool mint gives way to little snaps of bittersweet chocolate.",
  },
  {
    id: "mango",
    title: "Mango",
    accent: "",
    fullName: "Mango",
    scoop: "/images/signature-flavours/mango.webp",
    scoopScale: 1.035,
    scoopOffset: { x: 1.5, y: 0.1 },
    ingredients: [
      { src: "/assets/signature/mango-cube.webp", x: 11, y: 22, width: 11, rotation: -25 },
      { src: "/assets/signature/mango-slice.webp", x: 86, y: 20, width: 11, rotation: 9 },
      { src: "/assets/signature/mango-slice.webp", x: 11, y: 49, width: 15, rotation: -22 },
      { src: "/assets/signature/mango-cube.webp", x: 89, y: 48, width: 13, rotation: -35 },
      { src: "/assets/signature/mango-cube.webp", x: 85, y: 75, width: 13, rotation: -10 },
      { src: "/assets/signature/mango-cube.webp", x: 15, y: 76, width: 9, rotation: 17 },
      { src: "/assets/signature/mango-cube.webp", x: 78, y: 85, width: 5, rotation: -25 },
    ],
    base: "#2B1002",
    glow: "#f6a927",
    highlight: "#fff095",
    lighting: {
      vignette: ["#A85A12", "#783B08", "#4F2304", "#2B1002"],
      backlight: [
        "rgba(255,226,104,0.94)",
        "rgba(252,182,56,0.80)",
        "rgba(232,134,28,0.54)",
        "rgba(182,92,16,0.25)",
      ],
      floor: [
        "rgba(255,214,92,0.94)",
        "rgba(242,158,42,0.65)",
        "rgba(196,108,20,0.25)",
      ],
      shadow: [
        "rgba(22,8,0,0.95)",
        "rgba(34,14,2,0.80)",
        "rgba(46,20,4,0.42)",
      ],
    },
    description: "Golden mango with a smooth, creamy finish.",
    tastingNote:
      "A sunny scoop with the mellow sweetness of ripe mango pulp.",
  },
  {
    id: "cookies-and-cream",
    title: "Cookies &",
    accent: "Cream",
    fullName: "Cookies & Cream",
    scoop: "/images/signature-flavours/cookies-and-cream.webp",
    scoopScale: 1.015,
    scoopOffset: { x: 1.0, y: 0.6 },
    ingredients: [
      { src: "/assets/signature/half-cookie.webp", x: 11, y: 22, width: 11, rotation: -25 },
      { src: "/assets/signature/cookie.webp", x: 86, y: 20, width: 11, rotation: 9 },
      { src: "/assets/signature/cookie-crumbs.webp", x: 11, y: 49, width: 15, rotation: -22 },
      { src: "/assets/signature/half-cookie.webp", x: 89, y: 48, width: 13, rotation: -35 },
      { src: "/assets/signature/cookie.webp", x: 85, y: 75, width: 13, rotation: -10 },
      { src: "/assets/signature/cookie-crumbs.webp", x: 15, y: 76, width: 9, rotation: 17 },
      { src: "/assets/signature/cookie-crumbs.webp", x: 78, y: 85, width: 5, rotation: -25 },
    ],
    base: "#0B0E1B",
    glow: "#626d91",
    highlight: "#d3daff",
    lighting: {
      vignette: ["#424A6E", "#2A304C", "#191D32", "#0B0E1B"],
      backlight: [
        "rgba(246,244,255,0.88)",
        "rgba(202,208,244,0.74)",
        "rgba(146,156,206,0.50)",
        "rgba(102,112,162,0.24)",
      ],
      floor: [
        "rgba(236,236,255,0.88)",
        "rgba(180,188,232,0.60)",
        "rgba(122,132,182,0.24)",
      ],
      shadow: [
        "rgba(6,8,18,0.95)",
        "rgba(10,13,26,0.80)",
        "rgba(16,20,38,0.42)",
      ],
    },
    description: "Cocoa cookie crunch in creamy vanilla.",
    tastingNote:
      "Fine cocoa crumbs and chunky cookie pieces give every bite a different texture.",
  },
  {
    id: "pistachio-crunch",
    title: "Pistachio",
    accent: "Crunch",
    fullName: "Pistachio Crunch",
    scoop: "/images/signature-flavours/pistachio-crunch.webp",
    scoopScale: 1.02,
    scoopOffset: { x: 0.5, y: 0.1 },
    ingredients: [
      { src: "/assets/signature/shell-a.webp", x: 11, y: 22, width: 11, rotation: -25 },
      { src: "/assets/signature/kernel.webp", x: 86, y: 20, width: 11, rotation: 9 },
      { src: "/assets/signature/curl-a.webp", x: 11, y: 49, width: 15, rotation: -22 },
      { src: "/assets/signature/curl-b.webp", x: 89, y: 48, width: 13, rotation: -35 },
      { src: "/assets/signature/shell-b.webp", x: 85, y: 75, width: 13, rotation: -10 },
      { src: "/assets/signature/kernel.webp", x: 15, y: 76, width: 9, rotation: 17 },
      { src: "/assets/signature/crumbs.webp", x: 78, y: 85, width: 5, rotation: -25 },
    ],
    base: "#061E09",
    glow: "#7FBE2D",
    highlight: "#deff65",
    lighting: {
      vignette: ["#426D20", "#254D16", "#103510", "#061E09"],
      backlight: [
        "rgba(225,255,100,0.95)",
        "rgba(182,230,65,0.80)",
        "rgba(127,190,45,0.55)",
        "rgba(100,160,35,0.25)",
      ],
      floor: [
        "rgba(198,255,115,0.95)",
        "rgba(155,220,75,0.65)",
        "rgba(110,185,55,0.25)",
      ],
      shadow: [
        "rgba(5,18,0,0.95)",
        "rgba(10,30,2,0.80)",
        "rgba(15,35,5,0.42)",
      ],
    },
    description: "Roasted pistachios, dark chocolate and a creamy crunch.",
    tastingNote:
      "Silky pistachio ice cream with bittersweet ribbons and toasted pistachio nibs.",
  },
];
