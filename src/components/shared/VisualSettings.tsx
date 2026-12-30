"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useVisualSettings } from "@/hooks/useVisualSettings";
import { getTheme, themes } from "@/content/themes";
import type { GraphicsPreset } from "@/lib/graphics";
import {
  setVisualSettings,
  type ContrastMode,
  type MotionMode,
} from "@/lib/visual-settings";
import { themeVars } from "./ThemeScope";

const OPTION_CLASS =
  "settings-option rounded-sm border border-line px-3 py-2 text-xs font-semibold transition-colors";

const GRAPHICS_OPTIONS: { value: GraphicsPreset; label: string; hint: string }[] = [
  { value: "maximum", label: "Maximum", hint: "Full particles, glow, parallax, tilt." },
  { value: "balanced", label: "Balanced", hint: "Moderate particles, lighter effects." },
  { value: "low", label: "Low", hint: "Few particles, no glow or tilt." },
];

function OptionButton({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`${OPTION_CLASS} ${active ? "bg-strong text-on-strong" : "text-muted hover:border-accent hover:text-fg"}`}
    >
      {label}
    </button>
  );
}

export function VisualSettings() {
  const settings = useVisualSettings();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const activeTheme = getTheme(pathname.split("/")[1] ?? "") ?? themes.ayanokoji;

  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    const first = panel.current?.querySelector<HTMLElement>("button");
    first?.focus();
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  // Keep keyboard focus inside the open panel.
  const onPanelKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !panel.current || !open) return;
    const items = panel.current.querySelectorAll<HTMLElement>("button");
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const update = (patch: {
    graphics?: GraphicsPreset;
    motion?: MotionMode;
    contrast?: ContrastMode;
  }) => setVisualSettings({ ...settings, ...patch });

  return (
    <div
      ref={root}
      data-theme={activeTheme.id}
      style={themeVars(activeTheme)}
      className="fixed right-4 top-4 z-[70] bg-bg text-fg"
    >
      <button
        ref={trigger}
        type="button"
        aria-label="Visual settings"
        aria-expanded={open}
        aria-controls="visual-settings-panel"
        onClick={() => setOpen((value) => !value)}
        className="settings-trigger grid size-11 place-items-center border border-line bg-bg/85 text-fg shadow-[0_10px_40px_rgba(0,0,0,.18)] backdrop-blur-md hover:border-accent hover:text-accent"
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M6 14v6"/>
        </svg>
      </button>

      <div
        ref={panel}
        id="visual-settings-panel"
        role="dialog"
        aria-label="Visual settings"
        aria-hidden={!open}
        data-open={open}
        inert={!open}
        onKeyDown={onPanelKeyDown}
        className="settings-panel absolute right-0 top-14 w-[min(19rem,calc(100vw-2rem))] border border-line bg-bg/95 p-4 text-fg shadow-[0_24px_70px_rgba(0,0,0,.32)] backdrop-blur-xl"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Visual settings</p>
        <div className="mt-4 space-y-4">
          <fieldset style={{ "--d": "40ms" } as React.CSSProperties}>
            <legend className="mb-2 text-sm font-semibold">Graphics</legend>
            <div className="grid grid-cols-3 gap-2">
              {GRAPHICS_OPTIONS.map((option) => (
                <OptionButton
                  key={option.value}
                  active={settings.graphics === option.value}
                  label={option.label}
                  onClick={() => update({ graphics: option.value })}
                />
              ))}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {GRAPHICS_OPTIONS.find((option) => option.value === settings.graphics)?.hint}
            </p>
          </fieldset>
          <fieldset style={{ "--d": "90ms" } as React.CSSProperties}>
            <legend className="mb-2 text-sm font-semibold">Motion</legend>
            <div className="flex gap-2">
              <OptionButton active={settings.motion === "system"} label="System" onClick={() => update({ motion: "system" })} />
              <OptionButton active={settings.motion === "reduced"} label="Reduced" onClick={() => update({ motion: "reduced" })} />
            </div>
          </fieldset>
          <fieldset style={{ "--d": "140ms" } as React.CSSProperties}>
            <legend className="mb-2 text-sm font-semibold">Contrast</legend>
            <div className="flex gap-2">
              <OptionButton active={settings.contrast === "standard"} label="Standard" onClick={() => update({ contrast: "standard" })} />
              <OptionButton active={settings.contrast === "enhanced"} label="Enhanced" onClick={() => update({ contrast: "enhanced" })} />
            </div>
          </fieldset>
        </div>
      </div>
    </div>
  );
}
