"use client";

import { useEffect, useRef } from "react";
import type { CharacterTheme } from "@/content/themes";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { useVisualSettings } from "@/hooks/useVisualSettings";
import { getBudget } from "@/lib/graphics";

/**
 * Layered particle field.
 *
 * Three depth layers share one canvas. Sprites are pre-rendered once, so the
 * loop only draws images. Frame cost is measured every frame and the engine
 * lowers its own density / pixel ratio when the device cannot hold the rate.
 * 60 FPS is a target, not a forced setting.
 */

const LAYER_SPECS = [
  { size: 0.42, speed: 0.45, alpha: 0.38, softness: 0.55 },
  { size: 0.78, speed: 1, alpha: 0.68, softness: 0.35 },
  { size: 1.35, speed: 1.7, alpha: 1, softness: 0.22 },
] as const;

interface Particle {
  x: number;
  y: number;
  size: number;
  alpha: number;
  phase: number;
  layer: number;
}

function parseColor(value: string): [number, number, number] {
  const hex = value.trim().replace("#", "");
  if (hex.length === 3) {
    const [r, g, b] = hex.split("");
    return [parseInt(r + r, 16), parseInt(g + g, 16), parseInt(b + b, 16)];
  }
  if (hex.length === 6) {
    return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
  }
  return [255, 255, 255];
}

function makeSprite(rgb: [number, number, number], softness: number): HTMLCanvasElement {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const [r, g, b] = rgb;
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, `rgba(${r},${g},${b},1)`);
  gradient.addColorStop(softness, `rgba(${r},${g},${b},0.45)`);
  gradient.addColorStop(1, `rgba(${r},${g},${b},0)`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return canvas;
}

export function ParticleField({ theme }: { theme: CharacterTheme }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const { graphics } = useVisualSettings();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const budget = getBudget(graphics);
    const ambient = theme.ambient;
    const rgb = parseColor(theme.palette.accent);
    const bgRgb = parseColor(theme.palette.bg);
    const sprites = LAYER_SPECS.map((spec) => makeSprite(rgb, spec.softness));

    const layerCount = Math.min(budget.layers, LAYER_SPECS.length);
    const baseCount = Math.max(6, Math.round(ambient.density * budget.densityScale));
    const pool: Particle[] = [];

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = 1;
    let frameId = 0;
    let lastFrame = 0;
    let lastTime = 0;
    let active = baseCount;
    let scale = 1;
    let cost = 4;
    let samples = 0;
    let cursorX = 0;
    let cursorY = 0;
    let cursorActive = false;

    const createParticle = (layer: number): Particle => {
      const spec = LAYER_SPECS[layer];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: (0.5 + Math.random() * 0.9) * ambient.size * spec.size,
        alpha: 0.55 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        layer,
      };
    };

    const topUp = () => {
      pool.length = 0;
      const perLayer = Math.ceil(baseCount / layerCount);
      for (let layer = 0; layer < layerCount; layer += 1) {
        for (let i = 0; i < perLayer; i += 1) pool.push(createParticle(layer));
      }
      applyScale();
    };

    const applyScale = () => {
      active = Math.max(6, Math.round(pool.length * scale));
      canvas.dataset.particles = String(active);
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, budget.dprCap);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      topUp();
      // Draw the first frame at once: the field is never blank while the loop warms up,
      // and reduced motion gets its static picture without a loop.
      drawFrame(0);
    };

    const onPointerMove = (event: PointerEvent) => {
      cursorX = event.clientX;
      cursorY = event.clientY;
      cursorActive = true;
    };
    const onPointerLeave = () => {
      cursorActive = false;
    };

    const clear = (trail: boolean) => {
      ctx.globalCompositeOperation = "source-over";
      if (trail) {
        ctx.fillStyle = `rgba(${bgRgb[0]},${bgRgb[1]},${bgRgb[2]},0.22)`;
        ctx.fillRect(0, 0, width, height);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    const step = (delta: number, time: number) => {
      for (let i = 0; i < active; i += 1) {
        const p = pool[i];
        const spec = LAYER_SPECS[p.layer];
        const phase = p.phase + time * 0.00012;
        const angle = Math.sin((p.x * ambient.flow.twist + p.y * 0.7) * 0.0016 + phase) * ambient.flow.spread;

        p.x += (Math.cos(angle) * 0.5 + ambient.flow.driftX) * ambient.speed * spec.speed * delta;
        p.y += (Math.sin(angle) * 0.5 + ambient.flow.driftY) * ambient.speed * spec.speed * delta;

        if (budget.pointerForce && cursorActive) {
          const dx = p.x - cursorX;
          const dy = p.y - cursorY;
          const distance = Math.hypot(dx, dy);
          if (distance > 0 && distance < 140) {
            const force = (1 - distance / 140) * budget.pointerForce * delta * 3;
            p.x += (dx / distance) * force;
            p.y += (dy / distance) * force;
          }
        }

        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;
      }
    };

    const paint = () => {
      for (let i = 0; i < active; i += 1) {
        const p = pool[i];
        const radius = p.size * 4;
        ctx.globalAlpha = Math.min(1, ambient.opacity * p.alpha);
        ctx.drawImage(sprites[p.layer], p.x - radius, p.y - radius, radius * 2, radius * 2);
      }
      ctx.globalAlpha = 1;
    };

    const drawFrame = (time: number) => {
      // Trails only belong to the moving field. A static frame stays clean.
      clear(!reduced && budget.trails && ambient.trails);
      step(1, time);
      ctx.globalCompositeOperation = ambient.blend === "lighter" ? "lighter" : "source-over";
      paint();
      ctx.globalCompositeOperation = "source-over";
    };

    const adapt = () => {
      const before = scale;
      if (cost > 9 && scale > 0.25) scale = Math.max(0.25, scale - 0.15);
      else if (cost < 4 && scale < 1) scale = Math.min(1, scale + 0.1);
      if (before !== scale) applyScale();
    };

    const tick = (now: number) => {
      frameId = requestAnimationFrame(tick);
      if (document.hidden) return;
      if (budget.fpsCap && now - lastFrame < 1000 / budget.fpsCap) return;

      const delta = lastTime ? Math.min((now - lastTime) / 16.667, 2.5) : 1;
      lastTime = now;
      lastFrame = now;

      const start = performance.now();
      drawFrame(now);
      cost = cost * 0.88 + (performance.now() - start) * 0.12;
      samples += 1;
      if (samples % 30 === 0) adapt();
    };

    const start = () => {
      if (reduced || frameId) return;
      lastTime = 0;
      frameId = requestAnimationFrame(tick);
    };

    const stop = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    resize();
    if (reduced) {
      // Accessible alternative: one static frame, no motion, no loop.
      drawFrame(0);
    } else {
      start();
    }

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibilityChange);
    if (budget.pointerForce) {
      document.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
    }

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      document.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      ctx.clearRect(0, 0, width, height);
      delete canvas.dataset.particles;
    };
  }, [graphics, reduced, theme]);

  return <canvas ref={canvasRef} aria-hidden="true" className="particle-field" />;
}
