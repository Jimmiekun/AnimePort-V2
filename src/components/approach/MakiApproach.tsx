"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { approach } from "@/content/portfolio";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { MaskedHeading } from "@/components/shared/MaskedHeading";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";

const PAD = "pl-5 pr-11 sm:pl-10 sm:pr-12 lg:px-[6vw]";
const pad = (value: number) => String(value).padStart(2, "0");

/**
 * Maki's development approach: six slanted process posters in a native horizontal track.
 * Swipe or scroll sideways on a touch screen, or use the arrow controls.
 */
export function MakiApproach() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const reduced = useReducedMotion();

  const getCards = () =>
    Array.from(trackRef.current?.querySelectorAll<HTMLElement>("[data-step-card]") ?? []);

  const targetFor = useCallback((track: HTMLElement, card: HTMLElement) => {
    const styles = window.getComputedStyle(track);
    const offset = parseFloat(styles.scrollPaddingLeft) || parseFloat(styles.paddingLeft) || 0;
    return (
      card.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft - offset
    );
  }, []);

  const syncCurrent = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = getCards();
    if (!cards.length) return;
    if (cards.length > 1 && track.scrollWidth > track.clientWidth && track.scrollLeft >= track.scrollWidth - track.clientWidth - 2) {
      setCurrent(cards.length - 1);
      return;
    }
    let nearest = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;
    cards.forEach((card, index) => {
      const distance = Math.abs(targetFor(track, card) - track.scrollLeft);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearest = index;
      }
    });
    setCurrent(nearest);
  }, [targetFor]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    syncCurrent();
    track.addEventListener("scroll", syncCurrent, { passive: true });
    window.addEventListener("resize", syncCurrent);
    return () => {
      track.removeEventListener("scroll", syncCurrent);
      window.removeEventListener("resize", syncCurrent);
    };
  }, [syncCurrent]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const cards = getCards();
    const next = Math.min(cards.length - 1, Math.max(0, index));
    const card = cards[next];
    if (!card) return;
    setCurrent(next);
    track.scrollTo({
      left: targetFor(track, card),
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const lastIndex = approach.steps.length - 1;

  return (
    <section id="approach" className="relative border-t-2 border-line py-20 lg:py-28">
      <div className={PAD}>
        <div className="mx-auto max-w-[1300px]">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-muted">
                04 — Approach
              </Reveal>
              <MaskedHeading
                effect="cut"
                lines={["Development", "approach"]}
                className="font-display text-[clamp(2.75rem,11vw,6.5rem)] font-black uppercase leading-[0.86]"
              />
            </div>
            <Reveal delay={150} className="lg:col-span-5">
              <p className="max-w-[48ch] text-lg leading-relaxed text-fg/90">{approach.intro}</p>
            </Reveal>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t-2 border-line pt-5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => goTo(current - 1)}
                disabled={current === 0}
                aria-controls="maki-approach-track"
                aria-label="Previous step"
                className="maki-arrow"
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                onClick={() => goTo(current + 1)}
                disabled={current === lastIndex}
                aria-controls="maki-approach-track"
                aria-label="Next step"
                className="maki-arrow"
              >
                <span aria-hidden="true">→</span>
              </button>
              <span className="maki-counter font-display leading-none" aria-hidden="true">
                {pad(current + 1)}
                <span className="text-muted"> / {pad(approach.steps.length)}</span>
              </span>
            </div>
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">
                Swipe or scroll
              </span>
              <div className="maki-progress">
                {approach.steps.map((step, index) => (
                  <span key={step.id} data-on={index === current} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        id="maki-approach-track"
        ref={trackRef}
        tabIndex={0}
        role="region"
        aria-label="Development approach steps"
        className="maki-track mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6"
      >
        {approach.steps.map((step, index) => (
          <Reveal
            key={step.id}
            delay={(index % 3) * 70}
            className="w-[82vw] max-w-[420px] shrink-0 snap-start sm:w-[430px]"
          >
            <article
              data-step-card
              className={cn("maki-step group relative flex h-full flex-col border-2 border-line bg-panel/85")}
            >
              <div className="flex items-start justify-between gap-4 border-b-2 border-line pb-4">
                <span
                  className="maki-step-num font-display text-6xl font-black leading-none sm:text-7xl"
                  aria-hidden="true"
                >
                  {pad(index + 1)}
                </span>
                <span className="maki-step-tag border-2 border-accent px-2 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
                  Step {pad(index + 1)} / 06
                </span>
              </div>
              <h3 className="maki-step-title mt-6 font-display text-4xl font-black uppercase leading-[0.88] sm:text-5xl">
                {step.title}
              </h3>
              <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-fg/90">{step.summary}</p>
              <ul className="maki-step-practices mt-6 border-t-2 border-line pt-5">
                {step.practices.map((practice, practiceIndex) => (
                  <li key={practice}>
                    <span className="maki-step-mark" aria-hidden="true">
                      {pad(practiceIndex + 1)}
                    </span>
                    <span>{practice}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
