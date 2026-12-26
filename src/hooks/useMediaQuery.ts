"use client";

import { useSyncExternalStore } from "react";
import { useVisualSettings } from "@/hooks/useVisualSettings";

export function useMediaQuery(query: string, serverDefault = false): boolean {
  return useSyncExternalStore(
    (notify) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", notify);
      return () => mql.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
    () => serverDefault,
  );
}

export function useReducedMotion(): boolean {
  const systemReduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const settings = useVisualSettings();
  return systemReduced || settings.motion === "reduced";
}
