"use client";

import { useSyncExternalStore } from "react";
import {
  DEFAULT_VISUAL_SETTINGS,
  getVisualSettings,
  subscribeToVisualSettings,
  type VisualSettings,
} from "@/lib/visual-settings";

export function useVisualSettings(): VisualSettings {
  return useSyncExternalStore(
    subscribeToVisualSettings,
    getVisualSettings,
    () => DEFAULT_VISUAL_SETTINGS,
  );
}
