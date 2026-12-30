import Image from "next/image";
import { artwork } from "@/content/artwork";
import { contactLinks, profile, projects, type Project } from "@/content/portfolio";
import { themes } from "@/content/themes";
import { MakiApproach } from "@/components/approach/MakiApproach";
import { ImageText, MaskedHeading } from "@/components/shared/MaskedHeading";
import { PortraitStage } from "@/components/shared/PortraitStage";
import { Reveal } from "@/components/shared/Reveal";
import { ScrollIndex } from "@/components/shared/ScrollIndex";
import { ThemeScope } from "@/components/shared/ThemeScope";
import { cn } from "@/lib/utils";

const ART = artwork.maki;

const PAD = "pl-5 pr-11 sm:pl-10 sm:pr-12 lg:px-[6vw]";

const STATUS: Record<Project["status"], string> = {
  live: "Live",
  "in-progress": "In progress",
  "in-development": "In development",
};

/* Maki: poster wall. Full-bleed art, an oversized cut name over it, a giant outline numeral,
   a diagonal band, then a poster grid of projects and a solid colour contact block. */
export function MakiLayout() {
  return (
    <ThemeScope theme={themes.maki} page className="relative">
      <ScrollIndex
        variant="edge"
        ariaLabel="Sections"
        items={[
          { id: "projects", label: "Work", index: "01" },
          { id: "profile", label: "About", index: "02" },
          { id: "approach", label: "Approach", index: "03" },
          { id: "contact", label: "Contact", index: "04" },
        ]}
      />
      <main id="content">
        <Hero />
        <Projects />
        <Profile />
        <MakiApproach />
        <Contact />
      </main>
    </ThemeScope>
  );
}

function Hero() {
  return (
    <section className="relative isolate flex min-h-[92svh] flex-col justify-end overflow-hidden lg:min-h-svh">
      {/* Full-bleed artwork layer. */}
      <PortraitStage
        src={ART.hero.src}
        alt="Maki Zenin in profile against a dark background"
        sizes="100vw"
        objectPosition="60% 14%"
        priority
        scrollFade
        blur={ART.hero.blur}
        className="absolute inset-0 -z-10 h-full w-full"
      >
        <div className="absolute inset-0 bg-linear-to-t from-bg via-bg/60 to-bg/25 lg:bg-linear-to-r lg:from-bg lg:via-bg/50 lg:to-bg/10" />
        <div className="absolute inset-0 [background:radial-gradient(ellipse_at_70%_30%,transparent_22%,rgba(5,11,7,0.74)_100%)]" />
      </PortraitStage>

      {/* Raw grid lines over the art. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Oversized outline numeral: the poster anchor. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[3vw] top-20 z-0 select-none font-display text-[32vw] leading-none text-transparent opacity-70 [-webkit-text-stroke:1.5px_var(--accent)] lg:top-1/2 lg:-translate-y-1/2 lg:text-[25vw]"
      >
        01
      </div>

      {/* Diagonal band: desktop only, purely decorative. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-4%] bottom-[30%] z-0 hidden -rotate-2 items-center justify-between border-y border-accent/50 bg-strong/30 px-8 py-2 text-[11px] font-semibold uppercase tracking-[0.4em] text-fg/85 backdrop-blur-[2px] lg:flex"
      >
        <span>{profile.name}</span>
        <span>{profile.role}</span>
        <span>{profile.location}</span>
        <span>{profile.name}</span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 z-0 hidden -translate-y-1/2 text-[10px] font-semibold uppercase tracking-[0.45em] text-muted lg:block"
        style={{ writingMode: "vertical-rl" }}
      >
        Selected work — {profile.name}
      </div>

      <div
        className={`relative z-10 mx-auto w-full max-w-[1500px] pb-[calc(8.5rem+env(safe-area-inset-bottom))] pt-[24svh] lg:pb-28 lg:pt-32 ${PAD}`}
      >
        <Reveal className="mb-5 flex items-center gap-3 text-sm text-muted">
          <span className="h-1 w-10 bg-accent" aria-hidden="true" />
          {profile.role} · {themes.maki.layoutName}
        </Reveal>

        <MaskedHeading
          as="h1"
          effect="cut"
          lines={[themes.maki.name]}
          immediate
          delay={120}
          className="font-display text-[clamp(6rem,38vw,11rem)] font-black uppercase leading-[0.82] tracking-tight lg:text-[clamp(10rem,22vw,22rem)]"
        />

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-6">
          <div className="lg:col-span-7">
            <Reveal delay={350} className="w-fit max-w-full bg-strong px-3 py-2 font-display text-lg uppercase leading-none tracking-wide text-on-strong sm:text-2xl">
              {profile.tagline}
            </Reveal>

            <Reveal delay={500} className="mt-7 flex flex-wrap gap-3">
              <a href="#projects" className="cta cta-solid bg-accent px-6 py-3 font-semibold text-bg">
                <span>View projects</span>
              </a>
              <a href="#contact" className="cta cta-ghost border border-line bg-bg/50 px-6 py-3 font-semibold text-fg backdrop-blur-sm">
                <span>Contact</span>
              </a>
            </Reveal>
          </div>

          <Reveal delay={600} className="lg:col-span-5">
            <dl className="grid grid-cols-3 gap-4 border-t-2 border-accent pt-4 text-sm">
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">Name</dt>
                <dd className="mt-1 font-semibold">{profile.name}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">Alias</dt>
                <dd className="mt-1">{profile.alias}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">Location</dt>
                <dd className="mt-1">{profile.location}</dd>
              </div>
              {profile.availability.trim() ? (
                <div className="col-span-3">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">Availability</dt>
                  <dd className="mt-1">{profile.availability}</dd>
                </div>
              ) : null}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PosterCard({ project, index, wide = false }: { project: Project; index: number; wide?: boolean }) {
  return (
    <article
      className={cn(
        "poster-card group relative flex h-full flex-col overflow-hidden border border-line bg-panel/70",
        wide && "lg:grid lg:grid-cols-2",
      )}
    >
      <div
        className={cn(
          "poster-media relative overflow-hidden bg-bg",
          wide ? "aspect-[16/10] border-b border-line lg:aspect-auto lg:min-h-[340px] lg:border-b-0 lg:border-r" : "aspect-[16/10] border-b border-line",
        )}
      >
        <Image
          src={project.screenshot || "/images/projects/in-development.svg"}
          alt={project.screenshotAlt}
          fill
          unoptimized
          sizes={wide ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 640px) 50vw, 100vw"}
          className="object-cover object-top"
        />
        <span className="poster-status absolute left-4 top-4 bg-strong px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-on-strong">
          {STATUS[project.status]}
        </span>
        <span className="poster-num absolute right-4 top-2 font-display text-5xl font-black leading-none text-fg/85 sm:text-6xl">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <h3 className="poster-title font-display text-4xl font-black uppercase leading-[0.9] tracking-tight lg:text-5xl">{project.title}</h3>
        <p className="text-[0.95rem] leading-relaxed text-muted">{project.summary}</p>
        {project.stack.length ? (
          <ul aria-label="Technology stack" className="flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li key={item} className="border border-line px-2 py-1 text-xs text-muted">
                {item}
              </li>
            ))}
          </ul>
        ) : null}
        {project.liveUrl || project.sourceUrl ? (
          <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link text-sm font-semibold text-fg"
              >
                Live site<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
            {project.sourceUrl ? (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link text-sm font-semibold text-fg"
              >
                Source code<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section id="projects" className={`relative border-t-2 border-line py-20 lg:py-28 ${PAD}`}>
      <div className="mx-auto max-w-[1300px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-muted">02 — Selected work</Reveal>
            <ImageText
              text="Projects"
              src={ART.text.src}
              position="50% 44%"
              tint="linear-gradient(180deg, rgba(5,11,7,.38), rgba(5,11,7,.22))"
              className="font-display text-6xl font-black uppercase leading-[0.86] lg:text-8xl"
            />
          </div>
          <p className="max-w-[34ch] pb-1 text-sm text-muted">
            Five live builds. Each card links to the live site and, where open, the source.
          </p>
        </div>

        <figure className="art-frame relative mb-8 aspect-21/9 w-full overflow-hidden border border-line sm:aspect-21/7">
          <Image
            src={ART.extra.src}
            alt="Maki Zenin wrapping her hand in bandages against a blue sea wall"
            fill
            sizes="(min-width: 1300px) 1300px, 100vw"
            placeholder="blur"
            blurDataURL={ART.extra.blur}
            loading="lazy"
            className="object-cover"
            style={{ objectPosition: "50% 58%" }}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-bg via-bg/15 to-transparent" />
          <figcaption className="absolute bottom-3 left-4 text-[10px] font-semibold uppercase tracking-[0.32em] text-fg/85">
            Reference 04 — Field still
          </figcaption>
        </figure>

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 90} className={cn(i === 0 && "sm:col-span-2")}>
              <PosterCard project={p} index={i} wide={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Profile() {
  return (
    <section id="profile" className={`border-t-2 border-line py-20 lg:py-28 ${PAD}`}>
      <div className="mx-auto grid max-w-[1300px] gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-muted">03 — Background</Reveal>
          <MaskedHeading
            effect="cut"
            lines={["About"]}
            className="font-display text-7xl font-black uppercase leading-[0.86] lg:text-9xl"
          />
          <Reveal delay={200} className="mt-7 space-y-5 text-lg leading-relaxed">
            {profile.about.map((p, i) => (
              <p key={i} className="max-w-[52ch] text-fg/90">
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal delay={300} className="mt-12 w-full max-w-[300px]">
            <figure className="art-frame relative aspect-3/4 overflow-hidden border-2 border-line">
              <Image
                src={ART.decor.src}
                alt="Maki Zenin in athletic wear, arms crossed"
                fill
                sizes="(min-width: 1024px) 300px, 70vw"
                placeholder="blur"
                blurDataURL={ART.decor.blur}
                loading="lazy"
                className="object-cover"
                style={{ objectPosition: "50% 24%" }}
              />
              <span className="absolute left-3 top-3 bg-strong px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-on-strong">
                M—02
              </span>
            </figure>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
          <Reveal>
            <h3 className="font-display text-3xl font-black uppercase leading-none lg:text-4xl">Toolkit</h3>
            <ul className="mt-5 divide-y divide-line border-y-2 border-line">
              {profile.skills.map((s, i) => (
                <li key={`${s}-${i}`} className="skill-row flex items-baseline justify-between gap-4 py-3">
                  <span className="font-display text-2xl uppercase tracking-wide sm:text-3xl">{s}</span>
                  <span className="skill-mark border border-line px-1.5 py-0.5 text-xs tabular-nums text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="border-t-2 border-line bg-strong text-on-strong">
      <div className={`py-20 lg:py-28 ${PAD}`}>
        <div className="mx-auto grid max-w-[1300px] gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <Reveal className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-on-strong/80">05 — Contact</Reveal>
            <MaskedHeading
              effect="cut"
              lines={["Get in", "touch"]}
              className="font-display text-[clamp(4rem,18vw,8rem)] font-black uppercase leading-[0.86] lg:text-[clamp(5rem,9vw,9rem)]"
            />
          </div>
          <ul className="divide-y divide-on-strong/25 border-y border-on-strong/30 lg:col-span-7">
            {contactLinks
              .filter((link) => link.href)
              .map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="contact-link group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 py-5 text-xl hover:text-bg"
                  >
                    <span className="text-on-strong/80 group-hover:text-bg">{l.label}</span>
                    <span className="break-all underline decoration-on-strong decoration-2 underline-offset-4">{l.handle}</span>
                  </a>
                </li>
              ))}
          </ul>
        </div>
      </div>
      <div className={`border-t border-on-strong/25 pb-[calc(7rem+env(safe-area-inset-bottom))] pt-6 ${PAD}`}>
        <p className="mx-auto max-w-[1300px] text-sm text-on-strong/80">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </section>
  );
}
