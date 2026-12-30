"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { characterIds, getTheme, themes } from "@/content/themes";
import { goToExperience } from "@/lib/navigate";
import { themeVars } from "./ThemeScope";
import { cn } from "@/lib/utils";

const NUMBER: Record<string, string> = {
  ayanokoji: "01",
  megumi: "02",
  aizen: "03",
  maki: "04",
};

/** Persistent experience switcher. Hidden on the gateway, which is already a chooser. */
export function ThemeSwitcher() {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/") return null;
  const activeId = pathname.split("/")[1] ?? "";
  const active = getTheme(activeId);
  if (!active) return null;

  const go = (e: MouseEvent<HTMLAnchorElement>, href: string, color: string) => {
    // let modified clicks (new tab, etc.) behave normally
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (href === pathname) return;
    goToExperience(router, href, color);
  };

  const isMaki = active.id === "maki";

  return (
    <nav
      aria-label="Switch experience"
      data-theme={active.id}
      style={themeVars(active)}
      className="switcher surface-glass fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 mx-auto flex w-fit max-w-[calc(100vw-1.5rem)] text-fg shadow-[0_14px_50px_rgba(0,0,0,.28)]"
    >
      <Link
        href="/"
        onClick={(e) => go(e, "/", "#050505")}
        className="switcher-link flex min-h-11 min-w-11 items-center justify-center px-2.5 text-[11px] text-muted hover:text-accent sm:px-3 sm:text-xs"
        aria-label="All perspectives"
      >
        {active.id === "megumi" ? (
          <span aria-hidden="true" className="block size-2 rounded-full" style={{ background: active.palette.accent }} />
        ) : active.id === "aizen" ? (
          <span aria-hidden="true" className="font-display text-base italic leading-none">
            Index
          </span>
        ) : (
          <span aria-hidden="true" className="grid grid-cols-2 gap-[3px]">
            {characterIds.map((id) => (
              <span
                key={id}
                className={cn("block size-[5px]", isMaki && "skew-x-[-18deg]")}
                style={{ background: themes[id].palette.accent }}
              />
            ))}
          </span>
        )}
      </Link>
      {characterIds.map((id) => {
        const t = themes[id];
        const isActive = id === active.id;
        return (
          <Link
            key={id}
            href={`/${id}`}
            onClick={(e) => go(e, `/${id}`, t.palette.bg)}
            aria-current={isActive ? "page" : undefined}
            aria-label={t.name}
            className={cn(
              "switcher-link flex min-h-11 min-w-11 items-center justify-center gap-2 border-l border-line px-2.5 text-[11px] transition-colors sm:px-3 sm:text-xs",
              isActive ? "bg-strong text-on-strong" : "text-muted hover:bg-panel/70 hover:text-fg",
            )}
          >
            {active.id === "ayanokoji" ? (
              <span aria-hidden="true" className="text-[10px] tabular-nums">
                {NUMBER[id]}
              </span>
            ) : (
              <span
                aria-hidden="true"
                className={cn(
                  "block size-2 shrink-0",
                  active.id === "megumi" && "rounded-full",
                  isMaki && "skew-x-[-18deg]",
                )}
                style={{ background: t.palette.accent }}
              />
            )}
            <span className={cn(isActive ? "inline" : "hidden sm:inline", active.id === "ayanokoji" && "hidden sm:inline")}>
              {t.name}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
