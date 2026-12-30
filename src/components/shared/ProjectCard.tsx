"use client";

import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import type { Project } from "@/content/portfolio";
import { useMediaQuery, useReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

const STATUS: Record<Project["status"], string> = {
  live: "Live",
  "in-progress": "In progress",
  "in-development": "In development",
};

const CARD_WIDTH = "w-[82vw] max-w-[430px] shrink-0 sm:w-[410px] lg:w-[min(28vw,430px)]";

/** Megumi's depth-stack card: a glass slab over two shadow panels. */
export function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLElement>(null);
  const frameRef = useRef<number | null>(null);
  const finePointer = useMediaQuery("(pointer:fine)");
  const reduced = useReducedMotion();
  const effectsEnabled = finePointer && !reduced;

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const resetEffects = () => {
    const card = cardRef.current;
    if (!card) return;
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
    card.style.setProperty("--spotlight-x", "50%");
    card.style.setProperty("--spotlight-y", "50%");
    card.style.setProperty("--spotlight-opacity", "0");
    card.style.setProperty("--card-scale", "1");
  };

  const onPointerEnter = () => {
    if (!effectsEnabled) return;
    cardRef.current?.style.setProperty("--spotlight-opacity", "1");
    cardRef.current?.style.setProperty("--card-scale", "1.008");
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (!effectsEnabled) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    const tiltX = (0.5 - y) * 7;
    const tiltY = (x - 0.5) * 7;

    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      card.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
      card.style.setProperty("--spotlight-x", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--spotlight-y", `${(y * 100).toFixed(1)}%`);
      frameRef.current = null;
    });
  };

  return (
    <div data-card className={cn("project-card-parallax depth-card relative", CARD_WIDTH)}>
      <article
        ref={cardRef}
        data-effects={effectsEnabled ? "true" : "false"}
        onPointerEnter={onPointerEnter}
        onPointerMove={onPointerMove}
        onPointerLeave={resetEffects}
        className="project-card-tilt surface-glass relative z-10 flex h-full flex-col overflow-hidden"
      >
        <div className="depth-media relative aspect-[16/10] overflow-hidden border-b border-line bg-bg">
          {project.screenshot ? (
            <Image
              src={project.screenshot}
              alt={project.screenshotAlt}
              fill
              sizes="(min-width:1024px) 430px, 82vw"
              className="object-cover object-top"
            />
          ) : (
            <Image src="/images/projects/in-development.svg" alt={project.screenshotAlt} fill unoptimized sizes="440px" className="object-cover" />
          )}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-t from-panel/70 via-transparent to-transparent" />
          <span className="depth-pill absolute left-4 top-4 border border-accent/60 bg-bg/85 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-accent backdrop-blur-sm">
            {STATUS[project.status]}
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
          <h3 className="depth-title font-display text-4xl font-black uppercase leading-[0.9] tracking-tight">
            {project.title}
          </h3>
          <p className="text-[0.95rem] leading-relaxed text-muted">{project.summary}</p>
          {project.stack.length ? (
            <ul aria-label="Technology stack" className="flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item} className="depth-pill border border-line bg-panel/60 px-2.5 py-1 text-xs text-muted">
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
          {project.liveUrl || project.sourceUrl ? (
            <div className="mt-auto flex flex-wrap gap-2 pt-3">
              {project.liveUrl ? (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-link text-sm font-semibold text-fg">
                  Live site<span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
              {project.sourceUrl ? (
                <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-link text-sm font-semibold text-fg">
                  Source code<span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
        <div aria-hidden="true" className="project-card-shine pointer-events-none absolute inset-0 z-10" />
      </article>
    </div>
  );
}

export function FutureCard({ title, text }: { title: string; text: string }) {
  return (
    <article
      data-card
      className={cn(
        "flex flex-col justify-end gap-3 rounded-[26px] border border-dashed border-line bg-panel/40 p-6",
        CARD_WIDTH,
      )}
    >
      <span className="depth-pill w-fit border border-line px-2.5 py-0.5 text-xs font-semibold text-muted">Future</span>
      <h3 className="font-display text-4xl font-bold uppercase leading-none tracking-wide text-muted">{title}</h3>
      <p className="text-[0.95rem] leading-relaxed text-muted">{text}</p>
    </article>
  );
}
