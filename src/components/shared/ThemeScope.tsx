import type { CSSProperties, ReactNode } from "react";
import type { CharacterTheme } from "@/content/themes";
import { cn } from "@/lib/utils";
import { DocumentTheme } from "./DocumentTheme";

export function themeVars(theme: CharacterTheme): CSSProperties {
  const p = theme.palette;
  return {
    "--bg": p.bg,
    "--panel": p.panel,
    "--fg": p.fg,
    "--muted": p.muted,
    "--accent": p.accent,
    "--strong": p.strong,
    "--on-strong": p.onStrong,
    "--line": p.line,
    "--surface": p.surface,
    "--surface-strong": p.surfaceStrong,
    "--contrast-muted": p.contrastMuted,
    "--font-display-stack": theme.fonts.display,
    "--font-body-stack": theme.fonts.body,
    "--font-label-stack": theme.typography.label,
    "--ease-perspective": theme.motion.ease,
    "--motion-speed": String(theme.motion.speed),
    "--reveal-parallax": String(theme.motion.parallax),
    "--reveal-tilt": `${theme.motion.tilt}deg`,
    "--display-scale": String(theme.typography.scale),
    "--display-tracking": `${theme.typography.tracking}em`,
    colorScheme: theme.scheme,
  } as CSSProperties;
}

interface Props {
  theme: CharacterTheme;
  className?: string;
  children: ReactNode;
  /**
   * Page-level scope. The page colour comes from the document background
   * (set by <DocumentTheme> and the route), so the particle layer stays
   * visible behind the content. Slivers keep their own opaque background.
   */
  page?: boolean;
}

/** Applies a character's palette, fonts and motion tokens to everything inside it. */
export function ThemeScope({ theme, className, children, page = false }: Props) {
  return (
    <div
      data-theme={theme.id}
      data-layout={theme.structure.layout}
      style={themeVars(theme)}
      className={cn(page ? "text-fg font-sans" : "bg-bg text-fg font-sans", className)}
    >
      {page ? <DocumentTheme color={theme.palette.bg} scheme={theme.scheme} /> : null}
      {children}
    </div>
  );
}
