"use client";

import { useEffect, useRef } from "react";
import type { CharacterTheme } from "@/content/themes";
import { useMediaQuery, useReducedMotion } from "@/hooks/useMediaQuery";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
}

export function AmbientParticles({ theme }: { theme: CharacterTheme }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const finePointer = useMediaQuery("(pointer:fine)");
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (reduced || !canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let frameId = 0;
    let lastFrame = 0;
    let particles: Particle[] = [];
    let cursorX = 0;
    let cursorY = 0;
    let cursorActive = false;

    const dpr = Math.min(window.devicePixelRatio || 1, finePointer ? 1.5 : 1.25);
    const frameInterval = finePointer ? 1000 / 30 : 1000 / 20;
    const count = finePointer
      ? theme.ambient.density
      : Math.max(8, Math.round(theme.ambient.density * 0.45));

    const createParticle = (): Particle => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.16,
      vy: (Math.random() - 0.5) * 0.16,
      size: 0.45 + Math.random() * theme.ambient.size,
      alpha: 0.35 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
    });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);
      particles = Array.from({ length: count }, createParticle);
    };

    const onPointerMove = (event: PointerEvent) => {
      cursorX = event.clientX;
      cursorY = event.clientY;
      cursorActive = true;
    };

    const onPointerLeave = () => {
      cursorActive = false;
    };

    const draw = (now: number) => {
      frameId = requestAnimationFrame(draw);
      if (now - lastFrame < frameInterval) return;
      const delta = Math.min((now - lastFrame) / 16.667, 2);
      lastFrame = now;
      context.clearRect(0, 0, width, height);

      for (const particle of particles) {
        particle.phase += 0.006 * delta;
        particle.x += particle.vx * theme.ambient.speed * delta;
        particle.y += particle.vy * theme.ambient.speed * delta;
        particle.x += Math.sin(particle.phase) * 0.012 * delta;
        particle.y += Math.cos(particle.phase * 0.8) * 0.012 * delta;

        if (finePointer && cursorActive) {
          const dx = particle.x - cursorX;
          const dy = particle.y - cursorY;
          const distance = Math.hypot(dx, dy);
          if (distance > 0 && distance < 110) {
            const force = (1 - distance / 110) * 0.075 * delta;
            particle.x += (dx / distance) * force;
            particle.y += (dy / distance) * force;
          }
        }

        if (particle.x < -12) particle.x = width + 12;
        if (particle.x > width + 12) particle.x = -12;
        if (particle.y < -12) particle.y = height + 12;
        if (particle.y > height + 12) particle.y = -12;

        context.globalAlpha = theme.ambient.opacity * particle.alpha;
        context.fillStyle = theme.palette.accent;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
    };

    const stop = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
    };

    const start = () => {
      if (!frameId && !document.hidden) {
        lastFrame = 0;
        frameId = requestAnimationFrame(draw);
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    resize();
    start();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibilityChange);
    if (finePointer) {
      document.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
    }

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      document.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      context.clearRect(0, 0, width, height);
    };
  }, [finePointer, reduced, theme]);

  if (reduced) return null;

  return <canvas ref={canvasRef} aria-hidden="true" className="ambient-particles" />;
}
