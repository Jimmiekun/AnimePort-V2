"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { CharacterTheme } from "@/content/themes";
import { useMediaQuery, useReducedMotion } from "@/hooks/useMediaQuery";
import { loadGsap } from "@/lib/gsap";

const INTERACTIVE_SELECTOR =
  "a,button,input,textarea,select,summary,[role='button'],[tabindex]:not([tabindex='-1'])";

export function CustomCursor({ theme }: { theme: CharacterTheme }) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const finePointer = useMediaQuery("(pointer:fine)");
  const reduced = useReducedMotion();
  const enabled = finePointer && !reduced;

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!enabled || !cursor) return;

    let cancelled = false;
    let cleanup = () => {};

    void loadGsap().then(({ gsap }) => {
      if (cancelled) return;

      const root = document.documentElement;
      const setX = gsap.quickSetter(cursor, "x", "px");
      const setY = gsap.quickSetter(cursor, "y", "px");
      let currentX = 0;
      let currentY = 0;
      let targetX = 0;
      let targetY = 0;
      let velocityX = 0;
      let velocityY = 0;
      let initialized = false;

      gsap.set(cursor, { xPercent: -50, yPercent: -50, opacity: 0, scale: 1 });
      root.dataset.customCursor = "true";

      const setInteractive = (interactive: boolean) => {
        cursor.dataset.mode = interactive ? "interactive" : "default";
        gsap.to(cursor, {
          scale: interactive ? 1.65 : 1,
          duration: 0.18,
          ease: "power3.out",
          overwrite: true,
        });
      };

      const onPointerMove = (event: PointerEvent) => {
        targetX = event.clientX;
        targetY = event.clientY;
        if (!initialized) {
          currentX = targetX;
          currentY = targetY;
          initialized = true;
          setX(currentX);
          setY(currentY);
        }
        gsap.to(cursor, { opacity: 1, duration: 0.12, overwrite: "auto" });
      };

      const onPointerEnter = () => {
        gsap.to(cursor, { opacity: 1, duration: 0.12, overwrite: "auto" });
      };

      const onPointerLeave = () => {
        gsap.to(cursor, { opacity: 0, duration: 0.16, overwrite: "auto" });
        setInteractive(false);
      };

      const onPointerOver = (event: PointerEvent) => {
        const target = event.target;
        setInteractive(target instanceof Element && Boolean(target.closest(INTERACTIVE_SELECTOR)));
      };

      const onPointerOut = (event: PointerEvent) => {
        const target = event.relatedTarget;
        if (!(target instanceof Element) || !target.closest(INTERACTIVE_SELECTOR)) {
          setInteractive(false);
        }
      };

      const onPointerDown = () => {
        gsap.to(cursor, { scale: 0.72, duration: 0.12, ease: "power2.out", overwrite: true });
      };

      const onPointerUp = () => {
        setInteractive(cursor.dataset.mode === "interactive");
      };

      const tick = (_time: number, deltaTime: number) => {
        const delta = Math.min(deltaTime / 16.667, 2);
        velocityX += (targetX - currentX) * 0.16 * delta;
        velocityY += (targetY - currentY) * 0.16 * delta;
        velocityX *= Math.pow(0.76, delta);
        velocityY *= Math.pow(0.76, delta);
        currentX += velocityX * delta;
        currentY += velocityY * delta;
        setX(currentX);
        setY(currentY);
      };

      document.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerover", onPointerOver, { passive: true });
      document.addEventListener("pointerout", onPointerOut, { passive: true });
      document.addEventListener("pointerdown", onPointerDown, { passive: true });
      document.addEventListener("pointerup", onPointerUp, { passive: true });
      root.addEventListener("pointerenter", onPointerEnter);
      root.addEventListener("pointerleave", onPointerLeave);
      gsap.ticker.add(tick);

      cleanup = () => {
        gsap.ticker.remove(tick);
        document.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("pointerover", onPointerOver);
        document.removeEventListener("pointerout", onPointerOut);
        document.removeEventListener("pointerdown", onPointerDown);
        document.removeEventListener("pointerup", onPointerUp);
        root.removeEventListener("pointerenter", onPointerEnter);
        root.removeEventListener("pointerleave", onPointerLeave);
        delete root.dataset.customCursor;
        gsap.set(cursor, { opacity: 0, scale: 1 });
      };
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [enabled, theme.id]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      data-mode="default"
      className="custom-cursor"
      style={{ "--cursor-accent": theme.palette.accent } as CSSProperties}
    />
  );
}
