import type { CSSProperties } from "react";
import { approach } from "@/content/portfolio";
import { MaskedHeading } from "@/components/shared/MaskedHeading";
import { Reveal } from "@/components/shared/Reveal";

const PAD = "px-5 sm:px-10 lg:px-[6vw]";
const pad = (value: number) => String(value).padStart(2, "0");

/**
 * Megumi's development approach: six shadow panels that stack while the page scrolls.
 * Each card stays in view, and the next one settles over it with deeper offset layers.
 */
export function MegumiApproach() {
  return (
    <section id="approach" className={`relative border-t border-line py-24 lg:py-36 ${PAD}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[4%] top-[12%] h-[72%] w-[52%] max-w-[640px] -skew-x-6 border border-line bg-panel/20" />
        <div className="absolute left-[10%] top-[20%] h-[62%] w-[46%] max-w-[560px] skew-x-6 border border-line bg-panel/15" />
      </div>

      <div className="mx-auto max-w-[1300px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal className="mb-4 text-sm text-muted">03 — How I build</Reveal>
            <MaskedHeading
              effect="layers"
              lines={["Development", "approach"]}
              className="font-display text-[clamp(2.75rem,9vw,6rem)] font-black uppercase leading-[0.9]"
            />
          </div>
          <Reveal delay={150} className="lg:col-span-5">
            <p className="max-w-[48ch] text-lg leading-relaxed text-fg/90">{approach.intro}</p>
            <p className="mt-4 text-sm text-muted">Six steps · planning to refinement</p>
          </Reveal>
        </div>

        <ol className="approach-stack mt-12 lg:mt-16" aria-label="Development approach steps">
          {approach.steps.map((step, index) => (
            <li
              key={step.id}
              className="approach-stack-item"
              style={
                {
                  "--stack-top": `${(5.25 + index * 0.65).toFixed(2)}rem`,
                  "--stack-top-lg": `${(4.75 + index * 0.85).toFixed(2)}rem`,
                } as CSSProperties
              }
            >
              <Reveal delay={(index % 3) * 70}>
                <div className="approach-slab">
                  <article className="approach-slab-card rounded-[26px] border border-line bg-panel p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
                      <span
                        className="approach-slab-num font-display text-5xl font-bold leading-none text-accent sm:text-6xl"
                        aria-hidden="true"
                      >
                        {pad(index + 1)}
                      </span>
                      <span className="approach-slab-pill rounded-full border border-line bg-bg/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                        Step {pad(index + 1)} / 06
                      </span>
                    </div>
                    <h3 className="approach-slab-title mt-5 font-display text-3xl font-bold leading-[0.95] sm:text-4xl">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-fg/90 sm:text-lg">
                      {step.summary}
                    </p>
                    <ul className="approach-slab-practices mt-5">
                      {step.practices.map((practice) => (
                        <li key={practice}>{practice}</li>
                      ))}
                    </ul>
                  </article>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
