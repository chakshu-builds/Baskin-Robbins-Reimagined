import {
  type BaseId,
  type FlavourId,
  type MilkshakeFlavourId,
  type SundaeExtraToppingKey,
  type SundaeSauceId,
} from "@/data/dessert-customizer";
import { type BaseCustomization } from "@/store/builder-store";

export interface PresetRenderConfig {
  baseId: BaseId;
  baseLabel: string;
  scoops: FlavourId[];
  milkshakeShake?: MilkshakeFlavourId;
  customization: {
    sauce: SundaeSauceId;
    cream?: boolean;
    cherry?: boolean;
    wafer?: boolean;
    straw?: boolean;
    toppings?: Partial<Record<SundaeExtraToppingKey, boolean>>;
  };
}

export const PRESET_RENDER_CONFIGS: Record<string, PresetRenderConfig> = {
  "waffle-bowl-mixed": {
    baseId: "WaffleBowl",
    baseLabel: "Waffle Bowl",
    scoops: ["Vanilla", "BlackCurrant", "CookiesCream"],
    customization: { sauce: "none" },
  },
  "classic-cone-pistachio": {
    baseId: "Cone_Classic",
    baseLabel: "Classic Cone",
    scoops: ["Pistachio"],
    customization: { sauce: "none" },
  },
  "chocolate-cone-double": {
    baseId: "Cone_Chocolate",
    baseLabel: "Chocolate Cone",
    scoops: ["Strawberry", "Vanilla"],
    customization: { sauce: "none" },
  },
  "nut-cone-coffee": {
    baseId: "Cone_Nut",
    baseLabel: "Nut Cone",
    scoops: ["Coffee"],
    customization: { sauce: "none" },
  },
  "sundae-phase03-1": {
    baseId: "Sundae_Phase04",
    baseLabel: "Classic Sundae",
    scoops: ["Pistachio", "BelgianChocolate"],
    customization: {
      sauce: "fudge",
      cherry: true,
      wafer: true,
      toppings: {
        crushedPistachio: true,
        chocolateCurls: true,
      },
    },
  },
  "cup-triple-scoop": {
    baseId: "Cup_Large",
    baseLabel: "Large Cup",
    scoops: ["Mango", "MintChocolate", "Strawberry"],
    customization: { sauce: "none" },
  },
  "cup-cotton-candy": {
    baseId: "Cup_Small",
    baseLabel: "Small Cup",
    scoops: ["CottonCandy"],
    customization: { sauce: "none" },
  },
  "milkshake-strawberry": {
    baseId: "Milkshake_Classic",
    baseLabel: "Classic Milkshake",
    scoops: [],
    milkshakeShake: "strawberry",
    customization: {
      sauce: "none",
      straw: true,
      cherry: true,
    },
  },
};

export function resolvePresetCustomization(
  config: PresetRenderConfig
): BaseCustomization {
  return {
    sauce: config.customization.sauce,
    cream: Boolean(config.customization.cream),
    cherry: Boolean(config.customization.cherry),
    wafer: Boolean(config.customization.wafer),
    straw: Boolean(config.customization.straw),
    toppings: {
      crushedPistachio: Boolean(config.customization.toppings?.crushedPistachio),
      almonds: Boolean(config.customization.toppings?.almonds),
      sprinkles: Boolean(config.customization.toppings?.sprinkles),
      chocolateCurls: Boolean(config.customization.toppings?.chocolateCurls),
      cookieCrumbs: Boolean(config.customization.toppings?.cookieCrumbs),
    },
  };
}
