import { type StoryPhotoId } from "@/data/gallery";

export interface SpatialOrbitConfig {
  /** Organic starting angle in degrees (non-uniform distribution) */
  baseAngleDeg: number;
  /** Horizontal orbital radius in vw */
  radiusVw: number;
  /** Vertical orbital radius in vh */
  radiusVh: number;
  /** Organic offset from ellipse center (% of stage width/height) */
  offsetXPct: number;
  offsetYPct: number;
  /** Base Z depth (-120 distant to +90 foreground) */
  baseDepth: number;
  /** Depth oscillation amplitude along the orbit */
  depthSwing: number;
  /** Base scale multiplier */
  baseScale: number;
  /** Angular velocity multiplier */
  velocityMult: number;
  /** Resting opacity (0.60 - 0.95) */
  baseOpacity: number;
  /** Depth response multiplier for scroll momentum */
  scrollDepthMult: number;
  /** Stagger delay in seconds for initial emergence from behind center */
  entranceDelay: number;
  /** Width & height as percentage of stage */
  widthPct: number;
  heightPct: number;
}

export const SPATIAL_CONFIGS: Record<
  Exclude<StoryPhotoId, "hero">,
  SpatialOrbitConfig
> = {
  shop: {
    baseAngleDeg: -152,
    radiusVw: 38,
    radiusVh: 26,
    offsetXPct: -1.8,
    offsetYPct: -1.0,
    baseDepth: -45,
    depthSwing: 36,
    baseScale: 0.96,
    velocityMult: 0.98,
    baseOpacity: 0.78,
    scrollDepthMult: 0.97,
    entranceDelay: 0.08,
    widthPct: 14.3,
    heightPct: 25.8,
  },
  mint: {
    baseAngleDeg: -116,
    radiusVw: 31,
    radiusVh: 27,
    offsetXPct: 1.4,
    offsetYPct: -1.2,
    baseDepth: -85,
    depthSwing: 32,
    baseScale: 0.88,
    velocityMult: 0.96,
    baseOpacity: 0.68,
    scrollDepthMult: 0.95,
    entranceDelay: 0.16,
    widthPct: 13.3,
    heightPct: 23.0,
  },
  shake: {
    baseAngleDeg: -78,
    radiusVw: 34,
    radiusVh: 25,
    offsetXPct: -1.0,
    offsetYPct: 0.8,
    baseDepth: -15,
    depthSwing: 38,
    baseScale: 0.98,
    velocityMult: 1.0,
    baseOpacity: 0.82,
    scrollDepthMult: 1.0,
    entranceDelay: 0.12,
    widthPct: 14.3,
    heightPct: 23.9,
  },
  friends: {
    baseAngleDeg: -42,
    radiusVw: 41,
    radiusVh: 24,
    offsetXPct: 1.6,
    offsetYPct: -1.2,
    baseDepth: 45,
    depthSwing: 36,
    baseScale: 1.06,
    velocityMult: 1.02,
    baseOpacity: 0.92,
    scrollDepthMult: 1.03,
    entranceDelay: 0.2,
    widthPct: 15.2,
    heightPct: 25.8,
  },
  sundae: {
    baseAngleDeg: -4,
    radiusVw: 36,
    radiusVh: 22,
    offsetXPct: -1.0,
    offsetYPct: 1.2,
    baseDepth: 70,
    depthSwing: 28,
    baseScale: 1.08,
    velocityMult: 1.04,
    baseOpacity: 0.94,
    scrollDepthMult: 1.04,
    entranceDelay: 0.14,
    widthPct: 14.7,
    heightPct: 26.7,
  },
  retro: {
    baseAngleDeg: 34,
    radiusVw: 41,
    radiusVh: 27,
    offsetXPct: 1.4,
    offsetYPct: 1.0,
    baseDepth: -30,
    depthSwing: 38,
    baseScale: 0.95,
    velocityMult: 0.99,
    baseOpacity: 0.76,
    scrollDepthMult: 0.98,
    entranceDelay: 0.24,
    widthPct: 16.1,
    heightPct: 26.7,
  },
  sign: {
    baseAngleDeg: 72,
    radiusVw: 30,
    radiusVh: 28,
    offsetXPct: -1.4,
    offsetYPct: -0.8,
    baseDepth: 15,
    depthSwing: 34,
    baseScale: 1.0,
    velocityMult: 1.01,
    baseOpacity: 0.85,
    scrollDepthMult: 1.01,
    entranceDelay: 0.18,
    widthPct: 13.3,
    heightPct: 23.9,
  },
  cups: {
    baseAngleDeg: 108,
    radiusVw: 37,
    radiusVh: 27,
    offsetXPct: 1.0,
    offsetYPct: 1.2,
    baseDepth: 35,
    depthSwing: 34,
    baseScale: 1.04,
    velocityMult: 1.02,
    baseOpacity: 0.89,
    scrollDepthMult: 1.02,
    entranceDelay: 0.22,
    widthPct: 15.2,
    heightPct: 26.7,
  },
  scoop: {
    baseAngleDeg: 144,
    radiusVw: 42,
    radiusVh: 23,
    offsetXPct: -1.4,
    offsetYPct: -1.0,
    baseDepth: 25,
    depthSwing: 32,
    baseScale: 1.02,
    velocityMult: 1.01,
    baseOpacity: 0.87,
    scrollDepthMult: 1.01,
    entranceDelay: 0.1,
    widthPct: 12.9,
    heightPct: 23.9,
  },
  trays: {
    baseAngleDeg: 178,
    radiusVw: 34,
    radiusVh: 22,
    offsetXPct: 1.0,
    offsetYPct: 0.8,
    baseDepth: -55,
    depthSwing: 32,
    baseScale: 0.91,
    velocityMult: 0.97,
    baseOpacity: 0.74,
    scrollDepthMult: 0.96,
    entranceDelay: 0.26,
    widthPct: 12.4,
    heightPct: 28.5,
  },
};

export const BASE_ANGULAR_SPEED = 0.042; // Gentle resting orbit (rad/sec)
export const ENTRANCE_DURATION = 0.95; // Seconds for each photo to emerge from behind center

export function easeOutCubic(t: number): number {
  const inv = 1 - Math.max(0, Math.min(1, t));
  return 1 - inv * inv * inv;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}
