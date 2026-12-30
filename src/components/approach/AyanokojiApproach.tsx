"use client";

import { useState } from "react";
import { approach } from "@/content/portfolio";
import { MaskedHeading } from "@/components/shared/MaskedHeading";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";

const PAD = "px-5 sm:px-10 lg:pl-[9vw] lg:pr-[6vw]";
const pad = (value: number) => String(value).padStart(2, "0");

/**
 * Ayanokoji's development approach: a working protocol.
 * Desktop keeps an active directive panel beside a six-row file list.
 * On phones the selected row opens its own practices inline.
 */
export function AyanokojiApproach() {
  const [active, setActive] = useState(0);
  const activeStep = approach.steps[active];

  return (
    <section id="approach" className={`relative border-t border-line py-20 lg:py-32 ${PAD}`}>
      <div className="mx-auto max-w-[1300px]">
        <div className="grid gap-8 border-b border-line pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
              02 — Working method
            </Reveal>
            <MaskedHeading
              effect="snap"
              lines={["Development", "approach"]}
              className="font-display text-[clamp(2.75rem,10vw,6rem)] font-black uppercase leading-[0.86] tracking-tight lg:text-[clamp(4rem,7vw,7rem)]"
            />
          </div>
          <Reveal delay={180} className="lg:col-span-5">
            <p className="max-w-[48ch] text-lg leading-relaxed text-fg/90">{approach.intro}</p>
            <p className="mt-5 flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
              <span className="border border-accent px-2 py-0.5 text-accent">Protocol 06</span>
              <span>AI-assisted workflow</span>
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <Reveal className="hidden lg:col-span-5 lg:block">
            <aside
              id="method-detail"
              aria-live="polite"
              className="method-panel brackets relative border border-line bg-panel/70 p-7 lg:sticky lg:top-24 lg:min-h-[31rem]"
            >
              <i aria-hidden="true" />
              <i aria-hidden="true" />
              <i aria-hidden="true" />
              <i aria-hidden="true" />
              <div className="flex items-center justify-between gap-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
                <span>Active directive</span>
                <span className="text-accent">Step {pad(active + 1)} / 06</span>
              </div>
              <div key={activeStep.id} className="method-swap">
                <p className="method-index font-display font-black leading-[0.8] text-accent" aria-hidden="true">
                  {pad(active + 1)}
                </p>
                <h3 className="mt-4 font-display text-4xl font-black uppercase leading-[0.95] lg:text-5xl">
                  {activeStep.title}
                </h3>
                <p className="mt-4 max-w-[42ch] text-[1.02rem] leading-relaxed text-fg/90">{activeStep.summary}</p>
                <ul aria-label={`${activeStep.title} practices`} className="method-practices mt-6">
                  {activeStep.practices.map((practice) => (
                    <li key={practice}>{practice}</li>
                  ))}
                </ul>
              </div>
              <div className="method-ticks mt-7" aria-hidden="true">
                {approach.steps.map((step, index) => (
                  <span key={step.id} data-on={index <= active} />
                ))}
              </div>
            </aside>
          </Reveal>

          <ol className="border-t border-line lg:col-span-7" aria-label="Development approach steps">
            {approach.steps.map((step, index) => {
              const selected = active === index;
              const inlineId = `method-inline-${step.id}`;
              return (
                <li key={step.id} className="border-b border-line">
                  <Reveal delay={(index % 3) * 60}>
                    <button
                      type="button"
                      aria-pressed={selected}
                      aria-controls={inlineId}
                      onClick={() => setActive(index)}
                      className="method-row group relative w-full text-left"
                    >
                      <span
                        className="method-row-num font-display text-3xl font-black leading-none text-accent lg:text-4xl"
                        aria-hidden="true"
                      >
                        {pad(index + 1)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="method-row-title block font-display text-2xl font-black uppercase leading-none lg:text-3xl">
                          {step.title}
                        </span>
                        <span className="mt-2 block max-w-[54ch] text-sm leading-relaxed text-muted">
                          {step.summary}
                        </span>
                      </span>
                      <span
                        className="method-row-state shrink-0 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted"
                        aria-hidden="true"
                      >
                        {selected ? "Selected" : "Open file"}
                      </span>
                    </button>
                    <div
                      id={inlineId}
                      className={cn("method-inline", selected && "is-open")}
                      aria-hidden={!selected}
                    >
                      <p className="method-inline-label text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                        Practices
                      </p>
                      <ul className="method-practices mt-3">
                        {step.practices.map((practice) => (
                          <li key={practice}>{practice}</li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
