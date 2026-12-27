/**
 * Theme (perspective) configuration.
 *
 * Colours are applied as CSS variables by <ThemeScope>, so Tailwind utilities
 * (bg-bg, text-fg, text-accent ...) follow the active theme.
 *
 * The schema is intentionally wide: every perspective declares its own
 * structure, motion language, typography and atmosphere. Nothing here forces
 * two perspectives to share a layout. Layouts read only the fields they need.
 */

export type CharacterId = "ayanokoji" | "megumi" | "aizen" | "maki";

export interface Palette {
  bg: string; // page background
  panel: string; // raised surface
  fg: string; // primary text
  muted: string; // secondary text (kept >= 4.5:1 on bg)
  accent: string; // text-safe accent
  strong: string; // fills / blocks
  onStrong: string; // text on top of `strong`
  line: string; // hairlines
  surface: string; // translucent raised surface
  surfaceStrong: string; // stronger raised surface
  contrastMuted: string; // muted text in enhanced contrast mode
}

/** Named sections a perspective can place in its own order. */
export type SectionId = "hero" | "about" | "skills" | "approach" | "projects" | "contact";

/** The shape of the page. Each value is built by a separate layout component. */
export type PerspectiveLayout = "dossier" | "panels" | "editorial" | "poster";

export type NavMode = "index-rail" | "floating-pill" | "top-hairline" | "edge-menu";

export type ProjectPresentation = "rows" | "depth-stack" | "editorial-list" | "poster-grid";

export type RevealStyle = "snap" | "rise" | "fade" | "slam";

export interface StructureSettings {
  /** Layout family. Drives which perspective component renders. */
  layout: PerspectiveLayout;
  nav: NavMode;
  projects: ProjectPresentation;
  /** Section order for this perspective. Differs on purpose. */
  sections: SectionId[];
  /** True when the page uses pinned horizontal scrolling. */
  pinning: boolean;
}

export interface MotionSignature {
  /** CSS easing curve for this perspective. */
  ease: string;
  /** Duration multiplier. 1 = base speed. */
  speed: number;
  reveal: RevealStyle;
  /** Parallax intensity, 0..1. */
  parallax: number;
  /** Card tilt in degrees, 0 = none. */
  tilt: number;
}

export interface TypographySettings {
  display: string;
  body: string;
  label: string;
  /** Display size multiplier for this perspective. */
  scale: number;
  /** Letter spacing in em for display type. */
  tracking: number;
}

export interface ParticleSettings {
  density: number;
  speed: number;
  size: number;
  opacity: number;
  /** How particles drift. Different per perspective. */
  flow: {
    spread: number; // radians of spread around the base direction
    driftX: number;
    driftY: number;
    twist: number; // strength of the curl / swirl
  };
  blend: "normal" | "lighter";
  /** Soft trail streaks. Only for perspectives that want speed. */
  trails: boolean;
}

export interface CharacterTheme {
  id: CharacterId;
  name: string;
  layoutName: string;
  blurb: string;
  status: "ready" | "coming";
  scheme: "dark" | "light";
  palette: Palette;
  fonts: { display: string; body: string };
  structure: StructureSettings;
  motion: MotionSignature;
  typography: TypographySettings;
  ambient: ParticleSettings;
}

const BODY = '"Instrument Sans Variable", "Segoe UI", system-ui, sans-serif';
const LABEL = '"Instrument Sans Variable", "Segoe UI", system-ui, sans-serif';

export const themes: Record<CharacterId, CharacterTheme> = {
  ayanokoji: {
    id: "ayanokoji",
    name: "Ayanokoji",
    layoutName: "Classified dossier",
    blurb: "Cold, quiet and precise. Crimson on black.",
    status: "ready",
    scheme: "dark",
    palette: {
      bg: "#080304",
      panel: "#14080a",
      fg: "#ece4e1",
      muted: "#ab9c9c",
      accent: "#ec3b4d",
      strong: "#b3122a",
      onStrong: "#ffffff",
      line: "rgba(236, 228, 225, 0.16)",
      surface: "rgba(20, 8, 10, 0.72)",
      surfaceStrong: "rgba(32, 12, 15, 0.88)",
      contrastMuted: "#d7caca",
    },
    fonts: {
      display: '"Big Shoulders Display Variable", "Arial Narrow", Impact, sans-serif',
      body: BODY,
    },
    structure: {
      layout: "dossier",
      nav: "index-rail",
      projects: "rows",
      sections: ["hero", "about", "skills", "approach", "projects", "contact"],
      pinning: false,
    },
    motion: {
      ease: "cubic-bezier(0.16, 1, 0.3, 1)",
      speed: 0.85,
      reveal: "snap",
      parallax: 0.5,
      tilt: 6,
    },
    typography: {
      display: '"Big Shoulders Display Variable", "Arial Narrow", Impact, sans-serif',
      body: BODY,
      label: LABEL,
      scale: 1,
      tracking: -0.02,
    },
    ambient: {
      density: 56,
      speed: 0.26,
      size: 2.2,
      opacity: 0.62,
      flow: { spread: 0.45, driftX: 0.04, driftY: -0.22, twist: 0.55 },
      blend: "lighter",
      trails: true,
    },
  },
  megumi: {
    id: "megumi",
    name: "Megumi",
    layoutName: "Shadow panels",
    blurb: "Layered panels rising out of midnight blue.",
    status: "ready",
    scheme: "dark",
    palette: {
      bg: "#050813",
      panel: "#0c1226",
      fg: "#dfe6f5",
      muted: "#93a0bf",
      accent: "#7aa2ff",
      strong: "#2446a8",
      onStrong: "#ffffff",
      line: "rgba(223, 230, 245, 0.14)",
      surface: "rgba(12, 18, 38, 0.72)",
      surfaceStrong: "rgba(15, 26, 52, 0.88)",
      contrastMuted: "#c8d3ed",
    },
    fonts: {
      display: '"Space Grotesk Variable", "Segoe UI", system-ui, sans-serif',
      body: BODY,
    },
    structure: {
      layout: "panels",
      nav: "floating-pill",
      projects: "depth-stack",
      sections: ["hero", "about", "projects", "skills", "approach", "contact"],
      pinning: false,
    },
    motion: {
      ease: "cubic-bezier(0.22, 0.61, 0.36, 1)",
      speed: 1.15,
      reveal: "rise",
      parallax: 0.8,
      tilt: 8,
    },
    typography: {
      display: '"Space Grotesk Variable", "Segoe UI", system-ui, sans-serif',
      body: BODY,
      label: LABEL,
      scale: 1.05,
      tracking: -0.03,
    },
    ambient: {
      density: 68,
      speed: 0.2,
      size: 2.6,
      opacity: 0.68,
      flow: { spread: 1.4, driftX: 0.06, driftY: -0.14, twist: 1.1 },
      blend: "lighter",
      trails: false,
    },
  },
  aizen: {
    id: "aizen",
    name: "Aizen",
    layoutName: "Quiet editorial",
    blurb: "White space, soft blue and slow type.",
    status: "ready",
    scheme: "light",
    palette: {
      bg: "#f3f6fb",
      panel: "#e4ebf6",
      fg: "#0e1b33",
      muted: "#556583",
      accent: "#1d5bcb",
      strong: "#1d5bcb",
      onStrong: "#ffffff",
      line: "rgba(14, 27, 51, 0.16)",
      surface: "rgba(228, 235, 246, 0.72)",
      surfaceStrong: "rgba(240, 244, 250, 0.88)",
      contrastMuted: "#354864",
    },
    fonts: {
      display: '"Newsreader Variable", Georgia, "Times New Roman", serif',
      body: BODY,
    },
    structure: {
      layout: "editorial",
      nav: "top-hairline",
      projects: "editorial-list",
      sections: ["hero", "approach", "about", "skills", "projects", "contact"],
      pinning: false,
    },
    motion: {
      ease: "cubic-bezier(0.33, 0.15, 0.15, 1)",
      speed: 1.4,
      reveal: "fade",
      parallax: 0.25,
      tilt: 3,
    },
    typography: {
      display: '"Newsreader Variable", Georgia, "Times New Roman", serif',
      body: BODY,
      label: LABEL,
      scale: 1.1,
      tracking: -0.01,
    },
    ambient: {
      density: 30,
      speed: 0.16,
      size: 1.8,
      opacity: 0.5,
      flow: { spread: 2.4, driftX: 0.05, driftY: -0.08, twist: 0.35 },
      blend: "normal",
      trails: false,
    },
  },
  maki: {
    id: "maki",
    name: "Maki",
    layoutName: "Raw grid",
    blurb: "Hard angles and heavy type in forest green.",
    status: "ready",
    scheme: "dark",
    palette: {
      bg: "#050b07",
      panel: "#0d1811",
      fg: "#e4efe6",
      muted: "#93aa98",
      accent: "#52c27a",
      strong: "#1d7a44",
      onStrong: "#ffffff",
      line: "rgba(228, 239, 230, 0.16)",
      surface: "rgba(13, 24, 17, 0.72)",
      surfaceStrong: "rgba(18, 32, 23, 0.88)",
      contrastMuted: "#c6d8ca",
    },
    fonts: {
      display: 'Anton, "Arial Narrow", Impact, sans-serif',
      body: BODY,
    },
    structure: {
      layout: "poster",
      nav: "edge-menu",
      projects: "poster-grid",
      sections: ["hero", "skills", "projects", "about", "approach", "contact"],
      pinning: false,
    },
    motion: {
      ease: "cubic-bezier(0.85, 0, 0.15, 1)",
      speed: 0.7,
      reveal: "slam",
      parallax: 0.65,
      tilt: 10,
    },
    typography: {
      display: 'Anton, "Arial Narrow", Impact, sans-serif',
      body: BODY,
      label: '"Space Grotesk Variable", "Segoe UI", system-ui, sans-serif',
      scale: 1.15,
      tracking: 0.005,
    },
    ambient: {
      density: 40,
      speed: 0.42,
      size: 3.2,
      opacity: 0.58,
      flow: { spread: 0.25, driftX: 0.34, driftY: -0.06, twist: 0.12 },
      blend: "lighter",
      trails: true,
    },
  },
};

export const characterIds = Object.keys(themes) as CharacterId[];

export function getTheme(id: string): CharacterTheme | undefined {
  return (themes as Record<string, CharacterTheme | undefined>)[id];
}
