export interface DessertPreset {
  id: string;
  label: string;
  preview: string;
  ingredients: string[];
}

export interface DessertCategoryItem {
  id: "waffle-bowls" | "cones" | "sundaes" | "cups" | "milkshakes";
  name: string;
  ctaLabel: string;
  preview: string;
  /** Visual scale multiplier to equalize visible silhouette sizes across PNGs */
  silhouetteScale: number;
  presets: DessertPreset[];
}

/**
 * Available dessert categories for the carousel and Dessert Studio.
 */
export const DESSERT_CATEGORIES: DessertCategoryItem[] = [
  {
    id: "waffle-bowls",
    name: "Waffle Bowls",
    ctaLabel: "Explore Waffle Bowls",
    preview: "/assets/dessert-studio/previews/WaffleBowl_Mixed.webp",
    silhouetteScale: 0.96,
    presets: [
      {
        id: "waffle-bowl-mixed",
        label: "Mixed Trio Bowl",
        preview: "/assets/dessert-studio/previews/WaffleBowl_Mixed.webp",
        ingredients: [
          "Baked Waffle Bowl",
          "French Vanilla Scoop",
          "Black Currant Scoop",
          "Cookies & Cream Scoop",
        ],
      },
    ],
  },
  {
    id: "cones",
    name: "Cones",
    ctaLabel: "Explore Cones",
    preview: "/assets/dessert-studio/previews/ClassicCone_Pistachio.webp",
    silhouetteScale: 1.04,
    presets: [
      {
        id: "classic-cone-pistachio",
        label: "Classic Pistachio",
        preview: "/assets/dessert-studio/previews/ClassicCone_Pistachio.webp",
        ingredients: [
          "Classic Waffle Cone",
          "BR Paper Sleeve",
          "Pistachio Scoop",
        ],
      },
      {
        id: "chocolate-cone-double",
        label: "Chocolate Dip Double",
        preview: "/assets/dessert-studio/previews/ChocolateCone_Double.webp",
        ingredients: [
          "Chocolate-Dipped Waffle Cone",
          "BR Paper Sleeve",
          "Strawberry Scoop",
          "French Vanilla Scoop",
        ],
      },
      {
        id: "nut-cone-coffee",
        label: "Nutty Coffee",
        preview: "/assets/dessert-studio/previews/NutCone_Coffee.webp",
        ingredients: [
          "Chocolate-Dipped Waffle Cone",
          "Crushed Nuts Rim",
          "BR Paper Sleeve",
          "Coffee Scoop",
        ],
      },
    ],
  },
  {
    id: "sundaes",
    name: "Sundaes",
    ctaLabel: "Explore Sundaes",
    preview: "/assets/dessert-studio/previews/Sundae_Phase03_1_Desktop.webp",
    silhouetteScale: 1.06,
    presets: [
      {
        id: "sundae-phase03-1",
        label: "Classic Hot Fudge Sundae",
        preview: "/assets/dessert-studio/previews/Sundae_Phase03_1_Desktop.webp",
        ingredients: [
          "Crystal Sundae Bowl",
          "Vanilla Fudge Foundation",
          "Pistachio Scoop",
          "Belgian Chocolate Scoop",
          "Hot Fudge Sauce",
          "Maraschino Cherry",
          "Rolled Wafer",
          "Chocolate Shards",
          "Crushed Pistachios",
        ],
      },
    ],
  },
  {
    id: "cups",
    name: "Cups",
    ctaLabel: "Explore Cups",
    preview: "/assets/dessert-studio/previews/Cup_TripleScoop.webp",
    silhouetteScale: 0.96,
    presets: [
      {
        id: "cup-triple-scoop",
        label: "Triple Scoop Cup",
        preview: "/assets/dessert-studio/previews/Cup_TripleScoop.webp",
        ingredients: [
          "Large BR Cup",
          "Mango Scoop",
          "Mint Chocolate Chip Scoop",
          "Strawberry Scoop",
        ],
      },
      {
        id: "cup-cotton-candy",
        label: "Cotton Candy Cup",
        preview: "/assets/dessert-studio/previews/Cup_CottonCandy.webp",
        ingredients: ["Small BR Cup", "Cotton Candy Scoop"],
      },
    ],
  },
  {
    id: "milkshakes",
    name: "Milkshakes",
    ctaLabel: "Explore Milkshakes",
    preview: "/assets/carousel/strawberry-milkshake.webp",
    silhouetteScale: 1.0,
    presets: [
      {
        id: "milkshake-strawberry",
        label: "Strawberry Shake",
        preview: "/assets/dessert-studio/layered/shake-strawberry.webp",
        ingredients: [
          "Branded Clear Shake Cup",
          "Strawberry Milkshake",
          "Pink Striped Straw",
          "Maraschino Cherry",
        ],
      },
    ],
  },
];

export const INITIAL_CATEGORY_INDEX = 2; // Sundaes (03 / 04)

export interface CarouselMenuItem {
  id: "waffle-bowls" | "cones" | "sundaes" | "milkshakes" | "cups";
  name: string;
  ctaLabel: string;
  preview: string;
  silhouetteScale: number;
  studioCategoryIndex: number | null;
}

/**
 * Five-product "What's Your Craving?" showcase in exact display order:
 * Waffle Bowls, Cones, Sundaes (default center: 03 / 05), Milkshakes, Cups.
 * Milkshakes remains unavailable in the 3D Dessert Studio until its GLB is integrated.
 */
export const CAROUSEL_ITEMS: CarouselMenuItem[] = [
  {
    id: "waffle-bowls",
    name: "Waffle Bowls",
    ctaLabel: "Explore Waffle Bowls",
    preview: "/assets/carousel/strawberry-waffle-bowl.webp",
    silhouetteScale: 0.96,
    studioCategoryIndex: 0,
  },
  {
    id: "cones",
    name: "Cones",
    ctaLabel: "Explore Cones",
    preview: "/assets/carousel/pistachio-cone.webp",
    silhouetteScale: 1.02,
    studioCategoryIndex: 1,
  },
  {
    id: "sundaes",
    name: "Sundaes",
    ctaLabel: "Explore Sundaes",
    preview: "/assets/carousel/chocolate-fudge-sundae.webp",
    silhouetteScale: 1.02,
    studioCategoryIndex: 2,
  },
  {
    id: "milkshakes",
    name: "Milkshakes",
    ctaLabel: "Explore Milkshakes",
    preview: "/assets/carousel/strawberry-milkshake.webp",
    silhouetteScale: 1.0,
    studioCategoryIndex: 4,
  },
  {
    id: "cups",
    name: "Cups",
    ctaLabel: "Explore Cups",
    preview: "/assets/carousel/triple-scoop-cup.webp",
    silhouetteScale: 0.96,
    studioCategoryIndex: 3,
  },
];

export const INITIAL_CAROUSEL_INDEX = 2; // Sundaes (03 / 05)
