"use client";

import { useEffect, useRef, useState } from "react";
import { approach } from "@/content/portfolio";
import { MaskedHeading } from "@/components/shared/MaskedHeading";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";

const PAD = "px-5 sm:px-10 lg:px-[6vw]";
const pad = (value: number) => String(value).padStart(2, "0");

/**
 * Aizen's development approach: a quiet six-chapter essay.
 * A sticky margin contents list and progress hairline follow the chapter in view.
 */
export function AizenApproach() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const elements = stepRefs.current.filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (!visible.length) return;
        const current = visible[0].target as HTMLElement;
        setActive(Number(current.dataset.index));
      },
      { rootMargin: "-35% 0px -64% 0px", threshold: 0 },
    );
    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="approach" className={`border-t border-line py-24 lg:py-36 ${PAD}`}>
      <div className="mx-auto max-w-[1300px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal className="mb-4 text-sm text-muted">01 — Working method</Reveal>
            <MaskedHeading
              effect="fade"
              lines={["Development", "approach"]}
              delay={80}
              className="font-display text-[clamp(3rem,9vw,6.5rem)] font-medium leading-[0.95] tracking-[-0.01em]"
            />
          </div>
          <Reveal delay={200} className="lg:col-span-5">
            <p className="max-w-[48ch] text-lg leading-[1.8] text-fg/90">{approach.intro}</p>
            <div className="essay-progress mt-6" aria-hidden="true">
              <span style={{ transform: `scaleX(${(active + 1) / approach.steps.length})` }} />
            </div>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
              Chapter {pad(active + 1)} / 06
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="lg:sticky lg:top-24">
              <p className="essay-contents-label font-display text-lg italic text-muted">Contents</p>
              <ol className="essay-contents mt-4">
                {approach.steps.map((step, index) => (
                  <li key={step.id}>
                    <a
                      href={`#approach-${step.id}`}
                      onClick={() => setActive(index)}
                      aria-current={active === index ? "location" : undefined}
                      className={cn("essay-toc-link", active === index && "is-active")}
                    >
                      <span className="essay-toc-num" aria-hidden="true">
                        {pad(index + 1)}
                      </span>
                      {step.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <div className="lg:col-span-9">
            {approach.steps.map((step, index) => (
              <Reveal key={step.id} delay={(index % 3) * 50}>
                <article
                  id={`approach-${step.id}`}
                  data-index={index}
                  ref={(el) => {
                    stepRefs.current[index] = el;
                  }}
                  className={cn("essay-step", active === index && "is-active")}
                >
                  <div className="essay-step-head">
                    <span className="essay-num font-display italic" aria-hidden="true">
                      {pad(index + 1)}
                    </span>
                    <h3 className="essay-title font-display">{step.title}</h3>
                  </div>
                  <p className="essay-lede">{step.summary}</p>
                  <ul className="essay-notes" aria-label={`${step.title} practices`}>
                    {step.practices.map((practice) => (
                      <li key={practice}>{practice}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
