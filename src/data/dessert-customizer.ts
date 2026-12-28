import { type DessertCategoryItem } from "@/data/dessert-categories";
type DessertCategoryId = DessertCategoryItem["id"];

export type FlavourId =
  | "Pistachio"
  | "BelgianChocolate"
  | "Strawberry"
  | "Vanilla"
  | "Mango"
  | "CookiesCream"
  | "CottonCandy"
  | "MintChocolate"
  | "Coffee"
  | "BlackCurrant";

export type BaseId =
  | "Cone_Classic"
  | "Cone_Chocolate"
  | "Cone_Nut"
  | "Cup_Small"
  | "Cup_Medium"
  | "Cup_Large"
  | "WaffleBowl"
  | "Sundae_Phase04"
  | "Milkshake_Classic";

export interface FlavourSwatch {
  id: FlavourId;
  name: string;
  previewUrl: string;
}

export const LAYERED_FLAVOUR_URLS: Record<FlavourId, string> = {
  Strawberry: "/assets/dessert-studio/layered/strawberry.webp",
  Vanilla: "/assets/dessert-studio/layered/vanilla.webp",
  Mango: "/assets/dessert-studio/layered/mango.webp",
  CookiesCream: "/assets/dessert-studio/layered/cookies-cream.webp",
  CottonCandy: "/assets/dessert-studio/layered/cotton-candy.webp",
  MintChocolate: "/assets/dessert-studio/layered/mint-chip.webp",
  Coffee: "/assets/dessert-studio/layered/coffee.webp",
  BlackCurrant: "/assets/dessert-studio/layered/black-currant.webp",
  Pistachio: "/assets/dessert-studio/layered/pistachio.webp",
  BelgianChocolate: "/assets/dessert-studio/layered/chocolate.webp",
};

const FLAVOUR_NAMES: Record<FlavourId, string> = {
  Pistachio: "Pistachio",
  BelgianChocolate: "Belgian Chocolate",
  Strawberry: "Strawberry",
  Vanilla: "French Vanilla",
  Mango: "Mango",
  CookiesCream: "Cookies & Cream",
  CottonCandy: "Cotton Candy",
  MintChocolate: "Mint Chocolate Chip",
  Coffee: "Coffee",
  BlackCurrant: "Black Currant",
};

export const FLAVOUR_SWATCHES: FlavourSwatch[] = (
  Object.keys(FLAVOUR_NAMES) as FlavourId[]
).map((id) => ({
  id,
  name: FLAVOUR_NAMES[id],
  previewUrl: LAYERED_FLAVOUR_URLS[id],
}));

export const FLAVOUR_BY_ID = new Map<FlavourId, FlavourSwatch>(
  FLAVOUR_SWATCHES.map((f) => [f.id, f])
);

const BASE_VARIANTS_BY_CATEGORY: Record<
  Exclude<DessertCategoryId, "sundaes" | "milkshakes">,
  Array<{ id: BaseId; label: string; supportedScoops: number[] }>
> = {
  cones: [
    { id: "Cone_Classic", label: "Classic Cone", supportedScoops: [1, 2] },
    { id: "Cone_Chocolate", label: "Chocolate Cone", supportedScoops: [1, 2] },
    { id: "Cone_Nut", label: "Nut Cone", supportedScoops: [1, 2] },
  ],
  cups: [
    { id: "Cup_Small", label: "Small Cup", supportedScoops: [1] },
    { id: "Cup_Medium", label: "Medium Cup", supportedScoops: [1, 2] },
    { id: "Cup_Large", label: "Large Cup", supportedScoops: [1, 2, 3] },
  ],
  "waffle-bowls": [
    { id: "WaffleBowl", label: "Waffle Bowl", supportedScoops: [1, 2, 3] },
  ],
};

export function getBaseVariantsForCategory(categoryId: DessertCategoryId): {
  id: BaseId;
  label: string;
  supportedScoops: number[];
}[] {
  if (categoryId === "sundaes") {
    return [
      {
        id: "Sundae_Phase04",
        label: "Classic Sundae",
        supportedScoops: [1, 2, 3],
      },
    ];
  }
  if (categoryId === "milkshakes") {
    return [
      {
        id: "Milkshake_Classic",
        label: "Classic Milkshake",
        supportedScoops: [1],
      },
    ];
  }
  return BASE_VARIANTS_BY_CATEGORY[categoryId];
}

export type MilkshakeFlavourId = "empty" | "strawberry" | "chocolate" | "vanilla";

export const MILKSHAKE_FLAVOURS: Array<{
  id: Exclude<MilkshakeFlavourId, "empty">;
  label: string;
  previewUrl: string;
  shakeUrl: string;
}> = [
  {
    id: "strawberry",
    label: "Strawberry",
    previewUrl: "/assets/dessert-studio/layered/strawberry.webp",
    shakeUrl: "/assets/dessert-studio/layered/shake-strawberry.webp",
  },
  {
    id: "chocolate",
    label: "Chocolate",
    previewUrl: "/assets/dessert-studio/layered/chocolate.webp",
    shakeUrl: "/assets/dessert-studio/layered/shake-chocolate.webp",
  },
  {
    id: "vanilla",
    label: "Vanilla",
    previewUrl: "/assets/dessert-studio/layered/vanilla.webp",
    shakeUrl: "/assets/dessert-studio/layered/shake-vanilla.webp",
  },
];

export const LAYERED_BASE_URLS: Record<BaseId, string> = {
  Cone_Classic: "/assets/dessert-studio/layered/classic-cone.webp",
  Cone_Chocolate: "/assets/dessert-studio/layered/chocolate-cone.webp",
  Cone_Nut: "/assets/dessert-studio/layered/nut-cone.webp",
  Cup_Small: "/assets/dessert-studio/layered/cup.webp",
  Cup_Medium: "/assets/dessert-studio/layered/cup.webp",
  Cup_Large: "/assets/dessert-studio/layered/cup.webp",
  WaffleBowl: "/assets/dessert-studio/layered/basket-empty.webp",
  Sundae_Phase04: "/assets/dessert-studio/layered/glass-empty.webp",
  Milkshake_Classic: "/assets/dessert-studio/layered/shake-empty.webp",
};

export type SundaeSauceId = "none" | "fudge" | "caramel" | "strawberry-sauce";

export const SUNDAE_SAUCE_OPTIONS: Array<{
  id: SundaeSauceId;
  label: string;
  url?: string;
}> = [
  { id: "none", label: "No Sauce" },
  {
    id: "fudge",
    label: "Hot Fudge",
    url: "/assets/dessert-studio/layered/fudge.webp",
  },
  {
    id: "caramel",
    label: "Caramel",
    url: "/assets/dessert-studio/layered/caramel.webp",
  },
  {
    id: "strawberry-sauce",
    label: "Strawberry",
    url: "/assets/dessert-studio/layered/strawberry-sauce.webp",
  },
];

export type SundaeExtraToppingKey =
  | "crushedPistachio"
  | "almonds"
  | "sprinkles"
  | "chocolateCurls"
  | "cookieCrumbs";

export const SUNDAE_EXTRA_TOPPINGS: Array<{
  key: SundaeExtraToppingKey;
  label: string;
  url: string;
}> = [
  {
    key: "crushedPistachio",
    label: "Crushed Pistachios",
    url: "/assets/dessert-studio/layered/crushed-pistachio.webp",
  },
  {
    key: "almonds",
    label: "Roasted Almonds",
    url: "/assets/dessert-studio/layered/almonds.webp",
  },
  {
    key: "sprinkles",
    label: "Rainbow Sprinkles",
    url: "/assets/dessert-studio/layered/sprinkles.webp",
  },
  {
    key: "chocolateCurls",
    label: "Chocolate Curls",
    url: "/assets/dessert-studio/layered/chocolate-curls.webp",
  },
  {
    key: "cookieCrumbs",
    label: "Cookie Crumbs",
    url: "/assets/dessert-studio/layered/cookie-crumbs.webp",
  },
];

export function getCupMaxScoops(baseId: BaseId): number {
  if (baseId === "Cup_Small") return 1;
  if (baseId === "Cup_Large") return 3;
  return 2;
}

export function getLayeredMaxScoops(
  categoryId: DessertCategoryId,
  baseId: BaseId
): number {
  if (categoryId === "cups") return getCupMaxScoops(baseId);
  if (categoryId === "cones") return 2;
  if (categoryId === "waffle-bowls") return 3;
  if (categoryId === "milkshakes") return 1;
  return 3; // sundaes (1, 2, or 3 scoops)
}
