import { create } from "zustand";
import { type DessertCategoryItem } from "@/data/dessert-categories";
type DessertCategoryId = DessertCategoryItem["id"];
import {
  type BaseId,
  type FlavourId,
  getBaseVariantsForCategory,
  getLayeredMaxScoops,
  type MilkshakeFlavourId,
  type SundaeExtraToppingKey,
  type SundaeSauceId,
} from "@/data/dessert-customizer";

export type SundaeExtraToppingsState = Record<SundaeExtraToppingKey, boolean>;

export interface BaseCustomization {
  sauce: SundaeSauceId;
  cream: boolean;
  cherry: boolean;
  wafer: boolean;
  straw: boolean;
  toppings: SundaeExtraToppingsState;
}

export interface MilkshakeState {
  shake: MilkshakeFlavourId;
  cherry: boolean;
  straw: boolean;
}

export interface CategoryDraft {
  baseId: BaseId;
  scoopCount: number;
  activeSlot: number;
  flavours: FlavourId[];
}

export type StudioMode = "custom" | "presets";

const EMPTY_TOPPINGS: SundaeExtraToppingsState = {
  crushedPistachio: false,
  almonds: false,
  sprinkles: false,
  chocolateCurls: false,
  cookieCrumbs: false,
};

function createEmptyBaseCustomization(): BaseCustomization {
  return {
    sauce: "none",
    cream: false,
    cherry: false,
    wafer: false,
    straw: false,
    toppings: { ...EMPTY_TOPPINGS },
  };
}

function createInitialBaseCustomizations(): Record<
  DessertCategoryId,
  BaseCustomization
> {
  return {
    cones: createEmptyBaseCustomization(),
    cups: createEmptyBaseCustomization(),
    sundaes: createEmptyBaseCustomization(),
    "waffle-bowls": createEmptyBaseCustomization(),
    milkshakes: createEmptyBaseCustomization(),
  };
}

function createInitialDrafts(): Record<DessertCategoryId, CategoryDraft> {
  return {
    cones: {
      baseId: "Cone_Classic",
      scoopCount: 2,
      activeSlot: 0,
      flavours: ["Pistachio", "BelgianChocolate", "Strawberry"],
    },
    cups: {
      baseId: "Cup_Medium",
      scoopCount: 2,
      activeSlot: 0,
      flavours: ["Pistachio", "CookiesCream", "Strawberry"],
    },
    "waffle-bowls": {
      baseId: "WaffleBowl",
      scoopCount: 3,
      activeSlot: 0,
      flavours: ["Strawberry", "Mango", "MintChocolate"],
    },
    sundaes: {
      baseId: "Sundae_Phase04",
      scoopCount: 2,
      activeSlot: 0,
      flavours: ["Pistachio", "BelgianChocolate", "Strawberry"],
    },
    milkshakes: {
      baseId: "Milkshake_Classic",
      scoopCount: 1,
      activeSlot: 0,
      flavours: ["Strawberry"],
    },
  };
}

function createEmptyLayeredScoops(): Record<DessertCategoryId, FlavourId[]> {
  return {
    cones: [],
    cups: [],
    "waffle-bowls": [],
    sundaes: [],
    milkshakes: [],
  };
}

function createEmptyLayeredSlots(): Record<DessertCategoryId, number> {
  return {
    cones: 0,
    cups: 0,
    "waffle-bowls": 0,
    sundaes: 0,
    milkshakes: 0,
  };
}

interface BuilderState {
  studioMode: StudioMode;
  /** Per-base scratch-built customizations (all start empty / OFF) */
  baseCustomizations: Record<DessertCategoryId, BaseCustomization>;
  milkshakeShake: MilkshakeFlavourId;
  drafts: Record<DessertCategoryId, CategoryDraft>;
  layeredScoops: Record<DessertCategoryId, FlavourId[]>;
  layeredActiveSlot: Record<DessertCategoryId, number>;

  setStudioMode: (mode: StudioMode) => void;
  setBaseSauce: (categoryId: DessertCategoryId, sauce: SundaeSauceId) => void;
  toggleBaseOption: (
    categoryId: DessertCategoryId,
    part: "cream" | "cherry" | "wafer" | "straw"
  ) => void;
  toggleBaseTopping: (
    categoryId: DessertCategoryId,
    key: SundaeExtraToppingKey
  ) => void;
  setMilkshakeFlavour: (shake: MilkshakeFlavourId) => void;
  setBaseVariant: (categoryId: DessertCategoryId, baseId: BaseId) => void;
  setScoopCount: (categoryId: DessertCategoryId, count: number) => void;
  setLayeredActiveSlot: (categoryId: DessertCategoryId, slotIndex: number) => void;
  setLayeredSlotFlavour: (categoryId: DessertCategoryId, flavourId: FlavourId) => void;
  removeLayeredScoop: (categoryId: DessertCategoryId, slotIndex: number) => void;
  resetDraft: (categoryId: DessertCategoryId) => void;
}

export const useBuilderStore = create<BuilderState>((set) => ({
  studioMode: "custom",
  baseCustomizations: createInitialBaseCustomizations(),
  milkshakeShake: "empty",
  drafts: createInitialDrafts(),
  layeredScoops: createEmptyLayeredScoops(),
  layeredActiveSlot: createEmptyLayeredSlots(),

  setStudioMode: (mode) => set({ studioMode: mode }),

  setBaseSauce: (categoryId, sauce) =>
    set((state) => ({
      baseCustomizations: {
        ...state.baseCustomizations,
        [categoryId]: {
          ...state.baseCustomizations[categoryId],
          sauce,
        },
      },
    })),

  toggleBaseOption: (categoryId, part) =>
    set((state) => ({
      baseCustomizations: {
        ...state.baseCustomizations,
        [categoryId]: {
          ...state.baseCustomizations[categoryId],
          [part]: !state.baseCustomizations[categoryId][part],
        },
      },
    })),

  toggleBaseTopping: (categoryId, key) =>
    set((state) => ({
      baseCustomizations: {
        ...state.baseCustomizations,
        [categoryId]: {
          ...state.baseCustomizations[categoryId],
          toppings: {
            ...state.baseCustomizations[categoryId].toppings,
            [key]: !state.baseCustomizations[categoryId].toppings[key],
          },
        },
      },
    })),

  setMilkshakeFlavour: (milkshakeShake) => set({ milkshakeShake }),

  setBaseVariant: (categoryId, baseId) =>
    set((state) => {
      const prev = state.drafts[categoryId];
      const variants = getBaseVariantsForCategory(categoryId);
      const valid = variants.find((v) => v.id === baseId);
      if (!valid) return state;

      const supported = valid.supportedScoops;
      const nextCount = supported.includes(prev.scoopCount)
        ? prev.scoopCount
        : supported[supported.length - 1] ?? 1;
      const maxLayered = getLayeredMaxScoops(categoryId, baseId);
      const trimmedScoops = state.layeredScoops[categoryId].slice(0, maxLayered);
      const nextLayeredSlot = Math.min(
        state.layeredActiveSlot[categoryId],
        Math.min(trimmedScoops.length, maxLayered - 1)
      );

      return {
        layeredScoops: {
          ...state.layeredScoops,
          [categoryId]: trimmedScoops,
        },
        layeredActiveSlot: {
          ...state.layeredActiveSlot,
          [categoryId]: nextLayeredSlot,
        },
        drafts: {
          ...state.drafts,
          [categoryId]: {
            baseId,
            scoopCount: nextCount,
            activeSlot: Math.min(prev.activeSlot, nextCount - 1),
            flavours: prev.flavours,
          },
        },
      };
    }),

  setScoopCount: (categoryId, count) =>
    set((state) => {
      const prev = state.drafts[categoryId];
      if (categoryId === "sundaes") {
        if (![1, 2, 3].includes(count)) return state;
      } else if (prev.baseId !== "Sundae_Phase04" && prev.baseId !== "Milkshake_Classic") {
        const variant = getBaseVariantsForCategory(categoryId).find(
          (v) => v.id === prev.baseId
        );
        if (!variant || !variant.supportedScoops.includes(count)) return state;
      }

      const trimmedScoops = state.layeredScoops[categoryId].slice(0, count);
      const nextLayeredSlot = Math.min(
        state.layeredActiveSlot[categoryId],
        Math.min(trimmedScoops.length, count - 1)
      );

      return {
        layeredScoops: {
          ...state.layeredScoops,
          [categoryId]: trimmedScoops,
        },
        layeredActiveSlot: {
          ...state.layeredActiveSlot,
          [categoryId]: nextLayeredSlot,
        },
        drafts: {
          ...state.drafts,
          [categoryId]: {
            ...prev,
            scoopCount: count,
            activeSlot: Math.min(prev.activeSlot, count - 1),
          },
        },
      };
    }),

  setLayeredActiveSlot: (categoryId, slotIndex) =>
    set((state) => {
      const maxScoops = state.drafts[categoryId].scoopCount;
      const maxSelectable = Math.min(
        state.layeredScoops[categoryId].length,
        maxScoops - 1
      );
      return {
        layeredActiveSlot: {
          ...state.layeredActiveSlot,
          [categoryId]: Math.max(0, Math.min(slotIndex, maxSelectable)),
        },
      };
    }),

  setLayeredSlotFlavour: (categoryId, flavourId) =>
    set((state) => {
      const draft = state.drafts[categoryId];
      const maxScoops = Math.min(
        draft.scoopCount,
        getLayeredMaxScoops(categoryId, draft.baseId)
      );
      const next = [...state.layeredScoops[categoryId]];
      const slot = Math.max(
        0,
        Math.min(state.layeredActiveSlot[categoryId], maxScoops - 1)
      );
      next[slot] = flavourId;
      const nextActive = Math.min(next.length, maxScoops - 1);
      return {
        layeredScoops: {
          ...state.layeredScoops,
          [categoryId]: next,
        },
        layeredActiveSlot: {
          ...state.layeredActiveSlot,
          [categoryId]: nextActive,
        },
      };
    }),

  removeLayeredScoop: (categoryId, slotIndex) =>
    set((state) => {
      const curr = state.layeredScoops[categoryId];
      if (slotIndex < 0 || slotIndex >= curr.length) return state;
      const next = curr.filter((_, idx) => idx !== slotIndex);
      const draft = state.drafts[categoryId];
      const maxScoops = Math.min(
        draft.scoopCount,
        getLayeredMaxScoops(categoryId, draft.baseId)
      );
      // If all scoops removed, reset toppings/sauces/extras so no ingredients float on an empty surface
      const clearedCustom =
        next.length === 0 ? createEmptyBaseCustomization() : state.baseCustomizations[categoryId];
      return {
        layeredScoops: {
          ...state.layeredScoops,
          [categoryId]: next,
        },
        layeredActiveSlot: {
          ...state.layeredActiveSlot,
          [categoryId]: Math.min(next.length, maxScoops - 1),
        },
        baseCustomizations: {
          ...state.baseCustomizations,
          [categoryId]: clearedCustom,
        },
      };
    }),

  resetDraft: (categoryId) =>
    set((state) => {
      const initial = createInitialDrafts()[categoryId];
      return {
        ...(categoryId === "milkshakes" ? { milkshakeShake: "empty" as MilkshakeFlavourId } : {}),
        baseCustomizations: {
          ...state.baseCustomizations,
          [categoryId]: createEmptyBaseCustomization(),
        },
        layeredScoops: {
          ...state.layeredScoops,
          [categoryId]: [],
        },
        layeredActiveSlot: {
          ...state.layeredActiveSlot,
          [categoryId]: 0,
        },
        drafts: {
          ...state.drafts,
          [categoryId]: initial,
        },
      };
    }),
}));
