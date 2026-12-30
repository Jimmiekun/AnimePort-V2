"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface ScrollIndexItem {
  id: string;
  label: string;
  index: string;
}

type Variant = "rail" | "pill" | "hairline" | "edge";

interface Props {
  items: ScrollIndexItem[];
  variant: Variant;
  ariaLabel: string;
}

/**
 * In-page section index. Each perspective gets its own shape and behaviour:
 * rail (Ayanokoji), floating pill (Megumi), hairline bar (Aizen), edge tabs (Maki).
 */
export function ScrollIndex({ items, variant, ariaLabel }: Props) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const key = items.map((item) => item.id).join("|");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0 },
    );
    sections.forEach((section) => io.observe(section));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const link = (item: ScrollIndexItem, className: string, showLabel = true) => (
    <a
      key={item.id}
      href={`#${item.id}`}
      aria-label={showLabel ? undefined : item.label}
      aria-current={active === item.id ? "location" : undefined}
      onClick={() => setActive(item.id)}
      className={cn(className, active === item.id && "is-active")}
    >
      <span className={`${variant}-mark`} aria-hidden="true">
        {item.index}
      </span>
      {showLabel ? <span className={`${variant}-label`}>{item.label}</span> : null}
    </a>
  );

  if (variant === "rail") {
    return (
      <>
        <nav aria-label={ariaLabel} className="scroll-index-mobile">
          {items.map((item) => link(item, "mobile-chip", false))}
        </nav>
        <nav aria-label={ariaLabel} className="scroll-index-rail">
          <span className="rail-cap" aria-hidden="true">
            Index
          </span>
          <span className="rail-track" aria-hidden="true" />
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              onClick={() => setActive(item.id)}
              className={cn("rail-link", active === item.id && "is-active")}
            >
              <span className="rail-num">{item.index}</span>
              <span className="rail-line" aria-hidden="true" />
              <span className="rail-label">{item.label}</span>
            </a>
          ))}
        </nav>
      </>
    );
  }

  if (variant === "edge") {
    return (
      <nav aria-label={ariaLabel} className="scroll-index-edge">
        {items.map((item) => link(item, "edge-link"))}
      </nav>
    );
  }

  return (
    <nav aria-label={ariaLabel} className={cn("scroll-index", `scroll-index-${variant}`)}>
      {variant === "hairline" ? (
        <div className="hairline-inner">
          <span className="hairline-brand">Index</span>
          <div className="hairline-links">{items.map((item) => link(item, "hairline-link"))}</div>
        </div>
      ) : (
        items.map((item) => link(item, "pill-link"))
      )}
    </nav>
  );
}
