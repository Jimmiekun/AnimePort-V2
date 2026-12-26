export type AtmosphereMode = "full" | "calm";
export type MotionMode = "system" | "reduced";
export type ContrastMode = "standard" | "enhanced";

export interface VisualSettings {
  atmosphere: AtmosphereMode;
  motion: MotionMode;
  contrast: ContrastMode;
}

export const DEFAULT_VISUAL_SETTINGS: VisualSettings = {
  atmosphere: "full",
  motion: "system",
  contrast: "standard",
};

const STORAGE_KEY = "animeport.visual-settings";
const SETTINGS_EVENT = "animeport:visual-settings";

let currentSettings = DEFAULT_VISUAL_SETTINGS;
let initialized = false;

function normalizeSettings(value: Partial<VisualSettings>): VisualSettings {
  return {
    atmosphere: value.atmosphere === "calm" ? "calm" : "full",
    motion: value.motion === "reduced" ? "reduced" : "system",
    contrast: value.contrast === "enhanced" ? "enhanced" : "standard",
  };
}

function applyDataAttributes(settings: VisualSettings) {
  const root = document.documentElement;
  root.dataset.atmosphere = settings.atmosphere;
  root.dataset.motion = settings.motion;
  root.dataset.contrast = settings.contrast;
}

function readStoredSettings(): VisualSettings {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_VISUAL_SETTINGS;
    return normalizeSettings(JSON.parse(raw) as Partial<VisualSettings>);
  } catch (error) {
    console.warn("Unable to read visual settings.", error);
    return DEFAULT_VISUAL_SETTINGS;
  }
}

export function getVisualSettings(): VisualSettings {
  if (typeof window === "undefined") return DEFAULT_VISUAL_SETTINGS;
  if (!initialized) {
    currentSettings = readStoredSettings();
    initialized = true;
    applyDataAttributes(currentSettings);
  }
  return currentSettings;
}

export function setVisualSettings(settings: VisualSettings) {
  currentSettings = normalizeSettings(settings);
  initialized = true;
  applyDataAttributes(currentSettings);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentSettings));
  } catch (error) {
    console.warn("Unable to save visual settings.", error);
  }
  window.dispatchEvent(new Event(SETTINGS_EVENT));
}

export function subscribeToVisualSettings(callback: () => void) {
  const onSettings = () => callback();
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    currentSettings = readStoredSettings();
    applyDataAttributes(currentSettings);
    callback();
  };
  window.addEventListener(SETTINGS_EVENT, onSettings);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(SETTINGS_EVENT, onSettings);
    window.removeEventListener("storage", onStorage);
  };
}
