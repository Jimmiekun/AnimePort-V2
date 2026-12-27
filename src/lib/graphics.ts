/**
 * Graphics presets.
 *
 * A preset is a budget, not a switch. The particle engine and the CSS layers
 * read these numbers, and the engine may still lower them at runtime when the
 * device cannot hold the frame rate.
 */

export type GraphicsPreset = "maximum" | "balanced" | "low";

export interface QualityBudget {
  preset: GraphicsPreset;
  /** Depth layers to render. 1..3 */
  layers: number;
  /** Multiplier on the theme's base particle density. */
  densityScale: number;
  /** Hard cap on device pixel ratio for the particle canvas. */
  dprCap: number;
  glow: boolean;
  trails: boolean;
  parallax: boolean;
  tilt: boolean;
  /** Grain strength, 0..1. */
  grain: number;
  /** Frame cap. null = let requestAnimationFrame decide (60/120Hz). */
  fpsCap: number | null;
  pointerForce: number;
}

const BUDGETS: Record<GraphicsPreset, QualityBudget> = {
  maximum: {
    preset: "maximum",
    layers: 3,
    densityScale: 1,
    dprCap: 2,
    glow: true,
    trails: true,
    parallax: true,
    tilt: true,
    grain: 1,
    fpsCap: null,
    pointerForce: 0.09,
  },
  balanced: {
    preset: "balanced",
    layers: 2,
    densityScale: 0.62,
    dprCap: 1.5,
    glow: false,
    trails: false,
    parallax: true,
    tilt: true,
    grain: 0.7,
    fpsCap: null,
    pointerForce: 0.06,
  },
  low: {
    preset: "low",
    layers: 1,
    densityScale: 0.28,
    dprCap: 1,
    glow: false,
    trails: false,
    parallax: false,
    tilt: false,
    grain: 0.35,
    fpsCap: 30,
    pointerForce: 0,
  },
};

export function getBudget(preset: GraphicsPreset): QualityBudget {
  return BUDGETS[preset] ?? BUDGETS.balanced;
}

export function isGraphicsPreset(value: unknown): value is GraphicsPreset {
  return value === "maximum" || value === "balanced" || value === "low";
}

interface DeviceHints {
  saveData?: boolean;
  cores?: number;
  memory?: number;
  width?: number;
  reducedMotion?: boolean;
}

/** Pick a starting preset from device hints. The visitor can always override it. */
export function detectPreset(hints: DeviceHints = {}): GraphicsPreset {
  if (hints.saveData || hints.reducedMotion) return "low";
  const cores = hints.cores ?? 0;
  const memory = hints.memory ?? 0;
  const width = hints.width ?? 0;
  if (cores && cores <= 4) return "balanced";
  if (memory && memory <= 4) return "balanced";
  if (cores >= 8 && memory >= 8 && width >= 1280) return "maximum";
  return "balanced";
}

/** Read the hints from the live browser. Safe to call only on the client. */
export function readDeviceHints(): DeviceHints {
  if (typeof window === "undefined") return {};
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  return {
    saveData: Boolean(nav.connection?.saveData),
    cores: nav.hardwareConcurrency || 0,
    memory: nav.deviceMemory || 0,
    width: window.innerWidth,
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  };
}
