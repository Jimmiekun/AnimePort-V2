"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import type { Project } from "@/content/portfolio";
import { useMediaQuery, useReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

const STATUS: Record<Project["status"], string> = {
  live: "Live",
  "in-progress": "In progress",
  "in-development": "In development",
};

/**
 * Aizen's project index: a quiet editorial list. Rows open like a magazine
 * spread. On a fine pointer, a floating plate follows the cursor; on touch,
 * tapping a row opens the details with an inline image.
 */
export function EditorialProjects({ projects }: { projects: Project[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [floatId, setFloatId] = useState<string | null>(null);
  const finePointer = useMediaQuery("(pointer:fine)");
  const reduced = useReducedMotion();
  const previewEnabled = finePointer && !reduced;
  const previewRef = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, []);

  const placePreview = (clientX: number, clientY: number) => {
    const x = clientX + 28;
    const y = clientY - 120;
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const el = previewRef.current;
      if (!el) return;
      const maxX = window.innerWidth - el.offsetWidth - 16;
      const maxY = window.innerHeight - el.offsetHeight - 16;
      el.style.transform = `translate3d(${Math.max(16, Math.min(maxX, x))}px, ${Math.max(16, Math.min(maxY, y))}px, 0)`;
      frame.current = null;
    });
  };

  const movePreview = (event: ReactPointerEvent<HTMLElement>) => {
    if (!previewEnabled) return;
    placePreview(event.clientX, event.clientY);
  };

  const enterPreview = (event: ReactPointerEvent<HTMLElement>, id: string) => {
    if (!previewEnabled) return;
    setFloatId(id);
    placePreview(event.clientX, event.clientY);
  };

  const floating = projects.find((p) => p.id === floatId) ?? null;

  return (
    <div className="editorial-index">
      <ol>
        {projects.map((project, index) => {
          const open = openId === project.id;
          const panelId = `aizen-project-${project.id}`;
          return (
            <li key={project.id} className="editorial-row" data-open={open}>
              <div
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") enterPreview(event, project.id);
                }}
                onPointerLeave={() => setFloatId(null)}
                onPointerMove={movePreview}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenId(open ? null : project.id)}
                    className="editorial-toggle"
                  >
                    <span className="editorial-num" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="editorial-head">
                      <span className="editorial-title">{project.title}</span>
                      <span className="editorial-status">
                        {STATUS[project.status]}
                        {project.stack.length ? ` · ${project.stack.join(" / ")}` : ""}
                      </span>
                    </span>
                    <span className="editorial-plus" aria-hidden="true">
                      <span />
                      <span />
                    </span>
                  </button>
                </h3>
                <div id={panelId} className="editorial-details" aria-hidden={!open} inert={!open}>
                  <div>
                    <div className="editorial-body">
                      <div className="editorial-copy">
                        <p>{project.summary}</p>
                        {project.stack.length ? (
                          <ul aria-label="Technology stack" className="editorial-stack">
                            {project.stack.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        ) : null}
                        {project.liveUrl || project.sourceUrl ? (
                          <div className="editorial-links">
                            {project.liveUrl ? (
                              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-link">
                                Live site<span className="sr-only"> (opens in a new tab)</span>
                              </a>
                            ) : null}
                            {project.sourceUrl ? (
                              <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-link">
                                Source code<span className="sr-only"> (opens in a new tab)</span>
                              </a>
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                      <figure className="editorial-inline-img">
                        <Image
                          src={project.screenshot || "/images/projects/in-development.svg"}
                          alt={project.screenshotAlt}
                          fill
                          unoptimized
                          sizes="(min-width: 640px) 320px, 90vw"
                          className="object-cover object-top"
                        />
                      </figure>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {previewEnabled ? (
        <div
          ref={previewRef}
          aria-hidden="true"
          data-visible={Boolean(floating)}
          className="editorial-preview"
        >
          {floating ? (
            <>
              <Image
                src={floating.screenshot || "/images/projects/in-development.svg"}
                alt=""
                fill
                unoptimized
                sizes="320px"
                className="object-cover object-top"
              />
              <span className="editorial-preview-cap">{floating.title}</span>
            </>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
