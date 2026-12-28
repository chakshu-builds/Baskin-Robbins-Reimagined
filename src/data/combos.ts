import rawCombos from "./combos.json";

export type ComboId = "sundae-dates" | "family-night" | "shake-break";

export interface RawComboItem {
  name: string;
  image: string;
}

export interface RawComboEntry {
  id: string;
  title: string;
  copy?: string;
  cta: string;
  items: RawComboItem[];
  accents: string[];
  price?: string;
  originalPrice?: string;
  savings?: string;
}

export interface ComboAsset {
  src: string;
  width: number;
  height: number;
}

export interface ComboItem extends ComboAsset {
  name: string;
}

export interface ComboPairing {
  id: ComboId;
  title: string;
  titleLines: [string, string];
  copy?: string;
  cta: string;
  ctaAriaLabel: string;
  pairingSummary: string;
  items: [ComboItem, ComboItem];
  accents: [ComboAsset, ComboAsset];
  price?: string;
  originalPrice?: string;
  savings?: string;
}

const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "products/chocolate-sundae.webp": { width: 1197, height: 1314 },
  "products/strawberry-sundae.webp": { width: 1086, height: 1448 },
  "products/Mint-Chocolate-Chip.webp": { width: 1254, height: 1254 },
  "products/Mississippi-Mud.webp": { width: 1254, height: 1254 },
  "products/mango-shake.webp": { width: 1024, height: 1536 },
  "products/strawberry-shake.webp": { width: 1024, height: 1536 },
  "ingredients/brownie.webp": { width: 480, height: 467 },
  "ingredients/strawberry-half.webp": { width: 392, height: 422 },
  "ingredients/mint-leaf.webp": { width: 420, height: 418 },
  "ingredients/chocolate-shard.webp": { width: 470, height: 447 },
  "ingredients/mango-cube.webp": { width: 420, height: 432 },
  "ingredients/strawberry.webp": { width: 389, height: 506 },
};

const PAIRING_SUMMARIES: Record<ComboId, string> = {
  "sundae-dates":
    "A rich brownie-fudge sundae paired alongside a bright strawberry sundae — curated for sharing.",
  "family-night":
    "Cool mint chocolate chip meets deep chocolate fudge in an easygoing two-cup pairing.",
  "shake-break":
    "Sun-ripened mango and classic berry shakes topped with whipped cream and striped straws.",
};

function resolveOfferAsset(relativePath: string): ComboAsset {
  const dims = IMAGE_DIMENSIONS[relativePath] ?? { width: 800, height: 800 };
  return {
    src: `/assets/offers/${relativePath}`,
    width: dims.width,
    height: dims.height,
  };
}

function splitTitleLines(title: string): [string, string] {
  const parts = title.trim().split(/\s+/);
  if (parts.length >= 2) {
    return [parts[0], parts.slice(1).join(" ")];
  }
  return [title, ""];
}

export const COMBO_PAIRINGS: ComboPairing[] = (rawCombos as RawComboEntry[]).map(
  (entry) => {
    const id = entry.id as ComboId;
    const items = entry.items.map((item) => ({
      name: item.name,
      ...resolveOfferAsset(item.image),
    })) as [ComboItem, ComboItem];

    const accents = entry.accents.map((acc) =>
      resolveOfferAsset(acc)
    ) as [ComboAsset, ComboAsset];

    return {
      id,
      title: entry.title,
      titleLines: splitTitleLines(entry.title),
      copy: entry.copy,
      cta: entry.cta,
      ctaAriaLabel: `${entry.cta} — ${entry.title}`,
      pairingSummary: PAIRING_SUMMARIES[id],
      items,
      accents,
      ...(entry.price ? { price: entry.price } : {}),
      ...(entry.originalPrice ? { originalPrice: entry.originalPrice } : {}),
      ...(entry.savings ? { savings: entry.savings } : {}),
    };
  }
);

export const COMBO_BY_ID = new Map<ComboId, ComboPairing>(
  COMBO_PAIRINGS.map((combo) => [combo.id, combo])
);
