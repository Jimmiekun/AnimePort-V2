"use client";

import type { CSSProperties } from "react";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

export type MaskEffect = "rise" | "snap" | "layers" | "fade" | "cut";

interface Props {
  lines: string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number; // ms before the first line
  stagger?: number; // ms between lines
  /** Start immediately instead of waiting for scroll (use for the hero). */
  immediate?: boolean;
  /** Per-perspective entrance: snap (Ayanokoji), layers (Megumi), fade (Aizen), cut (Maki). */
  effect?: MaskEffect;
}

/** Heading whose lines rise out of a clipping mask. Decorative layers are hidden from assistive tech. */
export function MaskedHeading({
  lines,
  as: Tag = "h2",
  className,
  delay = 0,
  stagger = 110,
  immediate = false,
  effect = "rise",
}: Props) {
  const { ref, inView } = useInView<HTMLHeadingElement>(immediate ? "0px" : undefined);
  const layered = effect === "layers" || effect === "cut";
  return (
    <Tag ref={ref} data-in={inView} data-effect={effect} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="mask-line" style={{ "--d": `${delay + i * stagger}ms` } as CSSProperties}>
          {layered ? (
            <span className="mask-ghost" aria-hidden="true">
              {line}
            </span>
          ) : null}
          <span className="mask-inner">{line}</span>
        </span>
      ))}
    </Tag>
  );
}

/** Heading whose letters are filled with an image (text masking). */
export function ImageText({
  text,
  src,
  as: Tag = "h2",
  className,
  position = "30% 42%",
  tint = "linear-gradient(180deg, rgba(120,10,25,.38), rgba(8,3,4,.18))",
}: {
  text: string;
  src: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  position?: string;
  tint?: string;
}) {
  return (
    <Tag
      className={cn("image-text inline-block", className)}
      style={{ backgroundImage: `${tint}, url(${src})`, "--bg-pos": position } as CSSProperties}
    >
      {text}
    </Tag>
  );
}
