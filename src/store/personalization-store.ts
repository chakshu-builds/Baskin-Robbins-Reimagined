import { create } from "zustand";
import { type MoodId } from "@/data/mood-matches";

export type PersonalizationStage = "mood" | "name" | "result";

interface PersonalizationState {
  stage: PersonalizationStage;
  selectedMoodId: MoodId | null;
  visitorName: string;
  selectMood: (moodId: MoodId) => void;
  setVisitorName: (name: string) => void;
  goToStage: (stage: PersonalizationStage) => void;
  resetAll: () => void;
}

/**
 * Isolated Zustand store for Phase 06 (Find Your Flavour).
 * Kept separate from the 3D dessert builder store.
 */
export const usePersonalizationStore = create<PersonalizationState>((set) => ({
  stage: "mood",
  selectedMoodId: null,
  visitorName: "",

  selectMood: (moodId) => set({ selectedMoodId: moodId }),
  setVisitorName: (name) => set({ visitorName: name }),
  goToStage: (stage) => set({ stage }),
  resetAll: () =>
    set({
      stage: "mood",
      selectedMoodId: null,
      visitorName: "",
    }),
}));
