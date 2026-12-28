"use client";

import { useCallback, useSyncExternalStore } from "react";
import { type ComboId } from "@/data/combos";

const STORAGE_KEY = "br_saved_combos_v1";
const VALID_IDS = new Set<ComboId>([
  "sundae-dates",
  "family-night",
  "shake-break",
]);

const EMPTY_IDS: ComboId[] = [];
let cachedIds: ComboId[] = EMPTY_IDS;
let initializedFromStorage = false;
const listeners = new Set<() => void>();

function readSavedIds(): ComboId[] {
  if (typeof window === "undefined") return EMPTY_IDS;
  if (!initializedFromStorage) {
    initializedFromStorage = true;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          cachedIds = parsed.filter(
            (item): item is ComboId =>
              typeof item === "string" && VALID_IDS.has(item as ComboId)
          );
        }
      }
    } catch {
      // Storage blocked or unavailable; memory fallback remains active
    }
  }
  return cachedIds;
}

function writeSavedIds(ids: ComboId[]) {
  cachedIds = ids;
  initializedFromStorage = true;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // Storage blocked or unavailable; memory fallback remains active
    }
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getServerSnapshot(): ComboId[] {
  return EMPTY_IDS;
}

/**
 * Persists saved concept pairing IDs in localStorage with an automatic
 * in-memory fallback when browser storage is blocked.
 */
export function useSavedCombos() {
  const savedIds = useSyncExternalStore(
    subscribe,
    readSavedIds,
    getServerSnapshot
  );

  const isSaved = useCallback(
    (id: ComboId) => savedIds.includes(id),
    [savedIds]
  );

  const toggleSave = useCallback((id: ComboId) => {
    const current = readSavedIds();
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    writeSavedIds(next);
  }, []);

  return { savedIds, isSaved, toggleSave };
}
