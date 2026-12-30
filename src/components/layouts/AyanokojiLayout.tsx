import Image from "next/image";
import { artwork } from "@/content/artwork";
import { contactLinks, profile, projects, type Project } from "@/content/portfolio";
import { themes } from "@/content/themes";
import { AyanokojiApproach } from "@/components/approach/AyanokojiApproach";
import { ImageText, MaskedHeading } from "@/components/shared/MaskedHeading";
import { PortraitStage } from "@/components/shared/PortraitStage";
import { Reveal } from "@/components/shared/Reveal";
import { ScrollIndex } from "@/components/shared/ScrollIndex";
import { ThemeScope } from "@/components/shared/ThemeScope";

const ART = artwork.ayanokoji;

/* Extra left room on desktop for the evidence rail and its hover labels. */
const PAD = "px-5 sm:px-10 lg:pl-[9vw] lg:pr-[6vw]";

const STATUS: Record<Project["status"], string> = {
  live: "Live",
  "in-progress": "In progress",
  "in-development": "In development",
};

/* Ayanokoji: classified dossier. Framed evidence plate on the right, case index on the left,
   subject file on top of a redacted brief and case-file rows instead of a card track. */
export function AyanokojiLayout() {
  return (
    <ThemeScope theme={themes.ayanokoji} page className="relative">
      <ScrollIndex
        variant="rail"
        ariaLabel="File index"
        items={[
          { id: "profile", label: "About", index: "01" },
          { id: "approach", label: "Approach", index: "02" },
          { id: "projects", label: "Case files", index: "03" },
          { id: "contact", label: "Contact", index: "04" },
        ]}
      />
      <main id="content">
        <Hero />
        <Profile />
        <AyanokojiApproach />
        <Projects />
        <Contact />
      </main>
    </ThemeScope>
  );
}

function Hero() {
  return (
    <section className="grain relative isolate overflow-hidden lg:min-h-svh">
      {/* Crimson atmosphere and faint case lines. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 [background:radial-gradient(ellipse_at_76%_28%,color-mix(in_srgb,var(--accent)_20%,transparent),transparent_62%)]" />
        <div className="absolute inset-0 opacity-35 [background:repeating-linear-gradient(0deg,transparent_0_47px,var(--line)_47px_48px)]" />
      </div>

      {/* Evidence plate: a framed crop on phones, a tall plate on the right on desktop. */}
      <figure className="brackets art-frame absolute inset-x-5 top-6 z-0 h-[30svh] sm:inset-x-10 lg:inset-x-auto lg:left-auto lg:right-[6vw] lg:top-1/2 lg:h-[72svh] lg:w-[36vw] lg:-translate-y-1/2">
        <i />
        <i />
        <i />
        <i />
        <PortraitStage
          src={ART.hero.src}
          alt="Kiyotaka Ayanokoji standing in a classroom, used as the subject evidence plate"
          sizes="(min-width: 1024px) 36vw, 100vw"
          objectPosition="50% 32%"
          priority
          scrollFade
          blur={ART.hero.blur}
          className="h-full w-full border border-line"
        >
          <div className="absolute inset-0 bg-linear-to-t from-bg/65 via-transparent to-transparent" />
        </PortraitStage>
        <div
          aria-hidden="true"
          className="absolute -left-5 bottom-8 hidden -rotate-3 border-2 border-accent bg-bg/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent lg:block"
        >
          Classified
        </div>
        <figcaption className="absolute -bottom-8 left-0 hidden items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted lg:flex">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          Evidence 01 — Subject portrait
        </figcaption>
      </figure>

      <div
        className={`pointer-events-none relative z-10 mx-auto w-full max-w-[1500px] pb-[calc(8.5rem+env(safe-area-inset-bottom))] pt-[calc(30svh+4rem)] lg:flex lg:min-h-svh lg:max-w-none lg:flex-col lg:justify-center lg:pb-24 lg:pt-16 ${PAD}`}
      >
        <div className="pointer-events-auto lg:max-w-[48vw]">
          <nav
            aria-label="File shortcuts"
            className="mb-10 hidden items-center gap-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted lg:flex"
          >
            <a href="#profile" className="transition-colors hover:text-accent">
              01 About
            </a>
            <a href="#approach" className="transition-colors hover:text-accent">
              02 Approach
            </a>
            <a href="#projects" className="transition-colors hover:text-accent">
              03 Projects
            </a>
            <a href="#contact" className="transition-colors hover:text-accent">
              04 Contact
            </a>
          </nav>

          <Reveal className="mb-5 flex flex-wrap items-center gap-3 text-sm text-muted">
            <span className="border border-accent px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              File 001
            </span>
            <span>
              {profile.role} · {themes.ayanokoji.layoutName}
            </span>
          </Reveal>

          <MaskedHeading
            as="h1"
            effect="snap"
            lines={[profile.name]}
            immediate
            delay={150}
            className="font-display text-[clamp(4.5rem,27vw,9rem)] font-black uppercase leading-[0.86] tracking-tight lg:text-[clamp(7rem,13vw,13rem)]"
          />

          <Reveal delay={450} className="mt-5 max-w-[30ch] text-xl leading-snug sm:text-2xl">
            <span className="redact">{profile.tagline}</span>
          </Reveal>

          <Reveal delay={650}>
            <dl className="mt-8 grid max-w-md grid-cols-[7.5rem_1fr] gap-x-4 gap-y-2 border-t border-line pt-5 text-sm">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Name</dt>
              <dd>{profile.name}</dd>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Alias</dt>
              <dd>{profile.alias}</dd>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Location</dt>
              <dd>{profile.location}</dd>
              {profile.availability.trim() ? (
                <>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Availability</dt>
                  <dd>{profile.availability}</dd>
                </>
              ) : null}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="cta cta-solid bg-strong px-6 py-3 font-semibold text-on-strong">
                <span>View projects</span>
              </a>
              <a href="#contact" className="cta cta-ghost border border-line px-6 py-3 font-semibold">
                <span>Contact</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Profile() {
  return (
    <section id="profile" className={`relative border-t border-line py-20 lg:py-32 ${PAD}`}>
      <div className="mx-auto grid max-w-[1300px] gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5 lg:pt-12">
          <figure className="brackets art-frame group relative mx-auto aspect-square w-full max-w-[420px] lg:mx-0">
            <i />
            <i />
            <i />
            <i />
            <Image
              src={ART.decor.src}
              alt="Kiyotaka Ayanokoji seen from behind in his school uniform"
              fill
              sizes="(min-width: 1024px) 420px, 80vw"
              placeholder="blur"
              blurDataURL={ART.decor.blur}
              loading="lazy"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-bg/60 via-transparent to-transparent" />
            <figcaption className="absolute -bottom-7 left-0 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
              Exhibit A — Background
            </figcaption>
          </figure>

          <figure className="art-frame relative mx-auto mt-14 w-full max-w-[300px] border border-line bg-fg/5 p-2 lg:mx-0">
            <Image
              src={ART.extra.src}
              alt="Kiyotaka Ayanokoji character reference sheet with three expressions"
              width={ART.extra.width}
              height={ART.extra.height}
              sizes="(min-width: 1024px) 300px, 70vw"
              placeholder="blur"
              blurDataURL={ART.extra.blur}
              loading="lazy"
              className="h-auto w-full"
            />
            <figcaption className="mt-2 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
              <span>Appendix 01</span>
              <span>Expression sheet</span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">01 — Subject background</Reveal>
          <MaskedHeading
            effect="snap"
            lines={["About"]}
            className="font-display text-7xl font-black uppercase leading-[0.9] lg:text-9xl"
          />
          <Reveal delay={200} className="mt-8 max-w-[60ch] space-y-5 text-lg leading-relaxed">
            {profile.about.map((p, i) => (
              <p key={i} className="text-fg/90">
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal delay={300} className="mt-12 border-t border-line pt-6">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">Recorded skills</h3>
            <ul className="mt-3 flex min-w-0 flex-wrap gap-2.5 text-[0.95rem]">
              {profile.skills.map((s, i) => (
                <li key={`${s}-${i}`} className="flex max-w-full items-baseline gap-2 break-words border border-line px-3 py-1">
                  <span className="text-[10px] tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className={`relative border-t border-line py-20 lg:py-28 ${PAD}`}>
      <div className="mx-auto max-w-[1300px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <Reveal className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">03 — Case files</Reveal>
            <ImageText
              text="Case files"
              src={ART.text.src}
              position="50% 20%"
              tint="linear-gradient(180deg, rgba(179,18,42,.42), rgba(8,3,4,.42))"
              className="font-display text-6xl font-black uppercase leading-[0.9] sm:text-7xl lg:text-8xl"
            />
          </div>
          <p className="max-w-[36ch] pb-1 text-sm text-muted">
            Selected work. Each file lists the stack, a live link, and the source where it is open.
          </p>
        </div>

        <ol className="border-t border-line">
          {projects.map((p, i) => (
            <li key={p.id} className="border-b border-line">
              <Reveal>
                <article className="dossier-row group grid gap-5 py-7 lg:grid-cols-12 lg:items-start lg:gap-8">
                  <div className="flex items-center gap-3 lg:col-span-2 lg:flex-col lg:items-start lg:gap-2">
                    <span className="dossier-num font-display text-4xl font-black leading-none text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                      File {String(i + 1).padStart(2, "0")} · {STATUS[p.status]}
                    </span>
                  </div>

                  <div className="lg:col-span-7">
                    <h3 className="font-display text-4xl font-black uppercase leading-[0.92] transition-colors group-hover:text-accent lg:text-5xl">
                      {p.title}
                    </h3>
                    <p className="mt-3 max-w-[62ch] text-[0.95rem] leading-relaxed text-muted">{p.summary}</p>
                    {p.stack.length ? (
                      <ul aria-label="Technology stack" className="mt-4 flex flex-wrap gap-2">
                        {p.stack.map((item) => (
                          <li key={item} className="dossier-chip border border-line px-2 py-1 text-xs text-muted">
                            {item}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap gap-x-6 gap-y-2 lg:col-span-3 lg:justify-end lg:pt-1.5">
                    {p.liveUrl ? (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-link text-sm font-semibold text-fg"
                      >
                        Live site<span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : null}
                    {p.sourceUrl ? (
                      <a
                        href={p.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-link text-sm font-semibold text-fg"
                      >
                        Source code<span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className={`border-t border-line pb-[calc(8rem+env(safe-area-inset-bottom))] pt-20 lg:pt-32 ${PAD}`}
    >
      <div className="mx-auto grid max-w-[1300px] gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <Reveal className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">04 — End of file</Reveal>
          <MaskedHeading
            effect="snap"
            lines={["Get in", "touch"]}
            className="font-display text-[clamp(4rem,18vw,8rem)] font-black uppercase leading-[0.88] lg:text-[clamp(5rem,9vw,9rem)]"
          />
        </div>
        <ul className="divide-y divide-line border-y border-line lg:col-span-7">
          {contactLinks
            .filter((link) => link.href)
            .map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="contact-link group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 py-5 text-xl hover:text-accent"
                >
                  <span className="text-muted group-hover:text-accent">{l.label}</span>
                  <span className="break-all underline decoration-accent decoration-2 underline-offset-4">{l.handle}</span>
                </a>
              </li>
            ))}
        </ul>
      </div>
      <p className="mx-auto mt-14 max-w-[1300px] text-sm text-muted">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </section>
  );
}
