"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { getTheme, themes } from "@/content/themes";
import { AmbientParticles } from "./AmbientParticles";
import { CustomCursor } from "./CustomCursor";

export function VisualEffects() {
  const pathname = usePathname();
  const activeTheme = getTheme(pathname.split("/")[1] ?? "") ?? themes.ayanokoji;

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.activeTheme = activeTheme.id;
    root.style.setProperty("--accent", activeTheme.palette.accent);
    root.style.setProperty("--strong", activeTheme.palette.strong);
    root.style.setProperty("--bg", activeTheme.palette.bg);
    root.style.setProperty("--line", activeTheme.palette.line);

    return () => {
      delete root.dataset.activeTheme;
      root.style.removeProperty("--accent");
      root.style.removeProperty("--strong");
      root.style.removeProperty("--bg");
      root.style.removeProperty("--line");
    };
  }, [activeTheme]);

  return (
    <>
      <AmbientParticles theme={activeTheme} />
      <CustomCursor theme={activeTheme} />
    </>
  );
}
