import { type DessertCategoryItem } from "@/data/dessert-categories";
import { type SundaeExtraToppingKey } from "@/data/dessert-customizer";

export interface LayeredBaseProfile {
  baseBox: { left: number; top: number; width: number };
  shadowInset: string;
  scoopContainerClipPath?: string;
  baseFrontClipPath?: string;
  glassTranslucentClipPath?: string;
  scoopLayouts: Record<number, Array<[number, number, number]>>;
}

export const BASE_PROFILES: Record<DessertCategoryItem["id"], LayeredBaseProfile> = {
  cups: {
    baseBox: { left: 0, top: 47, width: 100 },
    shadowInset: "81% 14% 5%",
    scoopContainerClipPath:
      "polygon(0 0, 100% 0, 100% 55%, 89% 55%, 86% 80%, 14% 80%, 11% 55%, 0 55%)",
    baseFrontClipPath:
      "polygon(0 15%, 10% 15%, 12% 18.8%, 18% 21%, 26% 23%, 38% 24.8%, 50% 25.3%, 62% 24.8%, 74% 23%, 82% 21%, 88% 18.8%, 90% 15%, 100% 15%, 100% 100%, 0 100%)",
    scoopLayouts: {
      1: [[14, 13, 72]],
      2: [
        [7, 30, 47],
        [46, 30, 47],
      ],
      3: [
        [7, 30, 47],
        [46, 30, 47],
        [26, 5, 48],
      ],
    },
  },
  cones: {
    baseBox: { left: 10, top: 34, width: 80 },
    shadowInset: "88% 32% 2%",
    scoopContainerClipPath:
      "polygon(0 0, 100% 0, 100% 44%, 72% 44%, 64% 66%, 36% 66%, 28% 44%, 0 44%)",
    baseFrontClipPath:
      "polygon(0 10%, 28% 10%, 34% 14.5%, 42% 17%, 50% 17.8%, 58% 17%, 66% 14.5%, 72% 10%, 100% 10%, 100% 100%, 0 100%)",
    scoopLayouts: {
      1: [[31, 15, 38]],
      2: [
        [31, 16, 38],
        [32, 0, 36],
      ],
    },
  },
  "waffle-bowls": {
    baseBox: { left: 4, top: 26, width: 92 },
    shadowInset: "83% 18% 6%",
    baseFrontClipPath:
      "polygon(0 31%, 8% 35%, 14% 46%, 21% 47%, 27% 46%, 34% 52%, 40% 53%, 50% 48%, 55% 49%, 63% 53%, 69% 52%, 77% 45%, 83% 46%, 89% 43%, 95% 35%, 100% 31%, 100% 100%, 0 100%)",
    scoopLayouts: {
      1: [[25, 32, 50]],
      2: [
        [12, 39, 41],
        [47, 39, 41],
      ],
      3: [
        [12, 39, 41],
        [47, 39, 41],
        [30, 17, 40],
      ],
    },
  },
  sundaes: {
    baseBox: { left: 18, top: 31, width: 64 },
    shadowInset: "87% 24% 4%",
    scoopContainerClipPath:
      "polygon(0 0, 100% 0, 100% 44%, 77% 46%, 76.5% 51%, 74% 56.5%, 71% 61%, 50% 63%, 29% 61%, 26% 56.5%, 22% 51%, 21.5% 46%, 0 44%)",
    baseFrontClipPath:
      "polygon(0 21%, 8% 22%, 17% 23.5%, 28% 23%, 39% 24.8%, 50% 25.5%, 61% 24.8%, 72% 23%, 83% 23.5%, 92% 22%, 100% 21%, 100% 100%, 0 100%)",
    scoopLayouts: {
      1: [[28, 20, 44]],
      2: [
        [23, 26.5, 35],
        [42, 26.5, 35],
      ],
      3: [
        [23, 26.5, 35],
        [42, 26.5, 35],
        [33, 10.5, 34],
      ],
    },
  },
  milkshakes: {
    baseBox: { left: 14, top: 18, width: 72 },
    shadowInset: "80% 24% 8%",
    scoopLayouts: {},
  },
};

export const SPRINKLE_COLORS = [
  { body: "#FF2E7E", hi: "#FF8AB8" },
  { body: "#FFD43B", hi: "#FFF09E" },
  { body: "#26B2E6", hi: "#8CE0FF" },
  { body: "#3EC96B", hi: "#95F0B2" },
  { body: "#FF7B29", hi: "#FFB885" },
  { body: "#F7F4EE", hi: "#FFFFFF" },
];

export const TOPPING_SPECS: Record<
  SundaeExtraToppingKey,
  { perScoopCount: number; baseSize: number; assets: string[] }
> = {
  crushedPistachio: {
    perScoopCount: 7,
    baseSize: 6.2,
    assets: [
      "/assets/dessert-studio/layered/pieces/pistachio-1.webp",
      "/assets/dessert-studio/layered/pieces/pistachio-2.webp",
      "/assets/dessert-studio/layered/pieces/pistachio-3.webp",
      "/assets/signature/kernel.webp",
    ],
  },
  almonds: {
    perScoopCount: 5,
    baseSize: 7.4,
    assets: [
      "/assets/dessert-studio/layered/pieces/almond-1.webp",
      "/assets/dessert-studio/layered/pieces/almond-2.webp",
      "/assets/dessert-studio/layered/pieces/almond-3.webp",
      "/assets/dessert-studio/layered/pieces/almond-4.webp",
    ],
  },
  sprinkles: {
    perScoopCount: 14,
    baseSize: 3.8,
    assets: [],
  },
  chocolateCurls: {
    perScoopCount: 4,
    baseSize: 8.6,
    assets: [
      "/assets/signature/curl-a.webp",
      "/assets/signature/curl-b.webp",
    ],
  },
  cookieCrumbs: {
    perScoopCount: 6,
    baseSize: 6.4,
    assets: [
      "/assets/dessert-studio/layered/pieces/crumb-1.webp",
      "/assets/dessert-studio/layered/pieces/crumb-2.webp",
      "/assets/dessert-studio/layered/pieces/crumb-3.webp",
      "/assets/dessert-studio/layered/pieces/crumb-4.webp",
    ],
  },
};

function seededUnit(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export interface ToppingPiece {
  id: string;
  key: SundaeExtraToppingKey;
  src: string;
  sprinkleColor?: { body: string; hi: string };
  left: number;
  top: number;
  width: number;
  rot: number;
}

export function getDistributedToppingPieces(
  key: SundaeExtraToppingKey,
  activeCount: number,
  scoopLayout: Array<[number, number, number]>,
  isCone = false,
  isMilkshake = false
): ToppingPiece[] {
  if (scoopLayout.length === 0) return [];
  const spec = TOPPING_SPECS[key];
  const densityMult =
    activeCount <= 1 ? 1 : activeCount === 2 ? 0.68 : activeCount === 3 ? 0.52 : 0.4;
  const activePerScoop = Math.max(
    2,
    Math.round(spec.perScoopCount * densityMult)
  );
  const keySeed = key.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

  const pieces: ToppingPiece[] = [];
  scoopLayout.forEach(([sLeft, sTop, sWidth], scoopIdx) => {
    const cx = sLeft + sWidth * 0.5;
    const cy = sTop + sWidth * 0.37;
    const domeRx = sWidth * 0.33;
    const domeRy = sWidth * 0.27;
    const sizeScale = Math.max(0.92, Math.min(1.85, sWidth / 34));

    // Generate using fixed perScoopCount so existing piece positions never shift
    for (let i = 0; i < activePerScoop; i++) {
      const idxSeed = keySeed + scoopIdx * 97 + i * 17;
      const r1 = seededUnit(idxSeed + 1);
      const r2 = seededUnit(idxSeed + 2);
      const r3 = seededUnit(idxSeed + 3);

      // Offset starting angle per topping key for visual separation between ingredients
      const angle =
        i * 2.39996323 + (keySeed % 17) * 0.37 + scoopIdx * 1.15 + (r1 - 0.5) * 0.32;
      const rFrac = 0.22 + Math.sqrt((i + 0.5) / spec.perScoopCount) * 0.66;
      let dx = Math.cos(angle) * rFrac * domeRx;
      let dy = Math.sin(angle) * rFrac * domeRy * 0.72 - domeRy * 0.22;

      if (isCone && scoopLayout.length === 2 && scoopIdx === 0) {
        // Bottom cone scoop: sit on exposed lower-front crescent below top scoop
        dy += sWidth * 0.08;
        dx += (dx >= 0 ? 1 : -1) * sWidth * 0.1;
      } else if (scoopLayout.length === 3 && scoopIdx === 0) {
        dx -= sWidth * 0.09;
      } else if (scoopLayout.length === 3 && scoopIdx === 1) {
        dx += sWidth * 0.09;
      }

      // Keep strictly on upper curved scoop surfaces (never on container, rim, or background)
      dy = Math.max(-sWidth * 0.29, Math.min(sWidth * 0.12, dy));
      const maxDx = domeRx * 0.9;
      dx = Math.max(-maxDx, Math.min(maxDx, dx));

      const left = cx + dx;
      const top = cy + dy;
      const sprinkleScale = isMilkshake && key === "sprinkles" ? 0.45 : 1;
      const width = spec.baseSize * sizeScale * sprinkleScale * (0.82 + r2 * 0.36);
      const rot =
        key === "sprinkles"
          ? Math.round(((i + scoopIdx) % 2 === 0 ? 1 : -1) * (25 + r3 * 43))
          : Math.round((r3 - 0.5) * 165);
      const src =
        spec.assets.length > 0
          ? spec.assets[(i + scoopIdx) % spec.assets.length]
          : "";
      const sprinkleColor =
        key === "sprinkles"
          ? SPRINKLE_COLORS[(i + scoopIdx) % SPRINKLE_COLORS.length]
          : undefined;

      pieces.push({
        id: `${key}-s${scoopIdx}-${i}`,
        key,
        src,
        sprinkleColor,
        left,
        top,
        width,
        rot,
      });
    }
  });
  return pieces;
}
