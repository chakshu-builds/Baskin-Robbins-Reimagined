import rawGallery from "./gallery.json";

export type StoryPhotoId =
  | "hero"
  | "shop"
  | "scoop"
  | "friends"
  | "mint"
  | "trays"
  | "shake"
  | "sundae"
  | "cups"
  | "sign"
  | "retro";

export interface StoryPhoto {
  id: StoryPhotoId;
  src: string;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  alt: string;
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
  /** Offset toward stage center as percentage of element's own width/height for 65% gathered start */
  gatherXPercent: number;
  gatherYPercent: number;
  startRotate: number;
  objectPosition: string;
}

export interface ProcessStep {
  photo: StoryPhotoId;
  title: string;
  copy: string;
}

const DESKTOP_LAYOUT: Record<
  StoryPhotoId,
  { x: number; y: number; w: number; h: number; z: number }
> = {
  // Central featured strawberry cone (+14% larger, anchoring the composition)
  hero: { x: 492, y: 148, w: 276, h: 362, z: 11 },
  // Left wing (outer to inner, organic irregular spread)
  scoop: { x: 24, y: 196, w: 178, h: 178, z: 6 },
  shop: { x: 146, y: 18, w: 212, h: 204, z: 4 },
  cups: { x: 110, y: 428, w: 224, h: 216, z: 5 },
  trays: { x: 296, y: 210, w: 172, h: 236, z: 7 },
  sign: { x: 354, y: 468, w: 184, h: 178, z: 5 },
  // Top & bottom bridges
  mint: { x: 386, y: 10, w: 198, h: 174, z: 3 },
  // Right wing (inner to outer, organic irregular spread)
  shake: { x: 718, y: 14, w: 214, h: 178, z: 4 },
  sundae: { x: 794, y: 212, w: 218, h: 218, z: 7 },
  friends: { x: 1026, y: 74, w: 210, h: 192, z: 5 },
  retro: { x: 966, y: 426, w: 254, h: 214, z: 4 },
};

const STAGE_W = 1260;
const STAGE_H = 680;

const START_ROTATIONS: Record<StoryPhotoId, number> = {
  hero: 0,
  shop: -5,
  scoop: -7,
  friends: 6,
  mint: 8,
  trays: -6,
  shake: -4,
  sundae: 5,
  cups: -6,
  sign: 4,
  retro: 7,
};

const OBJECT_POSITIONS: Partial<Record<StoryPhotoId, string>> = {
  friends: "50% 22%",
  hero: "50% 42%",
  shop: "50% 45%",
  retro: "50% 50%",
  sundae: "50% 40%",
};

export function resolveStorySrc(rawSrc: string): string {
  const filename = rawSrc.replace(/^photos\//, "");
  return `/assets/story/${filename}`;
}

export const STORY_STAGE = rawGallery.stage;

export const STORY_PHOTOS: StoryPhoto[] = rawGallery.photos.map((p) => {
  const id = p.id as StoryPhotoId;
  const slot = DESKTOP_LAYOUT[id] ?? { x: p.x, y: p.y, w: p.w, h: p.h, z: p.z };
  const cx = slot.x + slot.w / 2;
  const cy = slot.y + slot.h / 2;
  const dxPx = (STAGE_W / 2 - cx) * 0.65;
  const dyPx = (STAGE_H / 2 - cy) * 0.65;

  return {
    id,
    src: resolveStorySrc(p.src),
    x: slot.x,
    y: slot.y,
    w: slot.w,
    h: slot.h,
    z: slot.z,
    alt: p.alt,
    leftPct: (slot.x / STAGE_W) * 100,
    topPct: (slot.y / STAGE_H) * 100,
    widthPct: (slot.w / STAGE_W) * 100,
    heightPct: (slot.h / STAGE_H) * 100,
    gatherXPercent: (dxPx / slot.w) * 100,
    gatherYPercent: (dyPx / slot.h) * 100,
    startRotate: START_ROTATIONS[id],
    objectPosition: OBJECT_POSITIONS[id] ?? "50% 50%",
  };
});

export const STORY_PHOTO_BY_ID = new Map<StoryPhotoId, StoryPhoto>(
  STORY_PHOTOS.map((photo) => [photo.id, photo])
);

export interface MobileStoryPlacement {
  id: StoryPhotoId;
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
  z: number;
}

/**
 * Curated 7-photo mobile composition preserving faces and the central cone
 * inside a taller 360:410 stage.
 */
export const MOBILE_STORY_PLACEMENTS: MobileStoryPlacement[] = [
  { id: "hero", leftPct: 28, topPct: 23, widthPct: 44, heightPct: 48, z: 11 },
  { id: "shop", leftPct: 16, topPct: 0, widthPct: 30.4, heightPct: 24.8, z: 4 },
  { id: "friends", leftPct: 54, topPct: 2, widthPct: 35.0, heightPct: 23.0, z: 5 },
  { id: "scoop", leftPct: 2, topPct: 27, widthPct: 26.7, heightPct: 22.1, z: 6 },
  { id: "sundae", leftPct: 68, topPct: 31, widthPct: 27.6, heightPct: 23.9, z: 6 },
  { id: "cups", leftPct: 5, topPct: 66, widthPct: 32.2, heightPct: 23.9, z: 4 },
  { id: "retro", leftPct: 56, topPct: 68, widthPct: 35.9, heightPct: 25.8, z: 3 },
];

export const PROCESS_STEPS: ProcessStep[] = rawGallery.steps.map((step) => ({
  photo: step.photo as StoryPhotoId,
  title: step.title,
  copy: step.copy,
}));
