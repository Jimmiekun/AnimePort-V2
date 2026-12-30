import Image from "next/image";
import { artwork } from "@/content/artwork";
import { contactLinks, futureProject, profile, projects } from "@/content/portfolio";
import { themes } from "@/content/themes";
import { AizenApproach } from "@/components/approach/AizenApproach";
import { EditorialProjects } from "@/components/shared/EditorialProjects";
import { ImageText, MaskedHeading } from "@/components/shared/MaskedHeading";
import { PortraitStage } from "@/components/shared/PortraitStage";
import { Reveal } from "@/components/shared/Reveal";
import { ScrollIndex } from "@/components/shared/ScrollIndex";
import { ThemeScope } from "@/components/shared/ThemeScope";

const ART = artwork.aizen;

const PAD = "px-5 sm:px-10 lg:px-[6vw]";

/* Aizen: quiet editorial. Light space, soft blue and a calm portrait on the right. */
export function AizenLayout() {
  return (
    <ThemeScope theme={themes.aizen} page className="relative">
      <ScrollIndex
        variant="hairline"
        ariaLabel="Sections"
        items={[
          { id: "approach", label: "Approach", index: "01" },
          { id: "profile", label: "About", index: "02" },
          { id: "projects", label: "Work", index: "03" },
          { id: "contact", label: "Contact", index: "04" },
        ]}
      />
      <main id="content">
        <Hero />
        <AizenApproach />
        <Profile />
        <Projects />
        <Contact />
      </main>
    </ThemeScope>
  );
}

function Hero() {
  return (
    <section className="relative isolate lg:min-h-svh">
      <PortraitStage
        src={ART.hero.src}
        alt="Sosuke Aizen in profile under a moonlit blue sky"
        sizes="(min-width: 1024px) 64vw, 100vw"
        objectPosition="50% 28%"
        priority
        scrollFade
        blur={ART.hero.blur}
        className="absolute inset-x-0 top-0 -z-10 h-[32svh] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[64%]"
      >
        {/* Fade the still into the page colour on every edge. */}
        <div className="absolute inset-0 bg-bg/25 mix-blend-screen lg:bg-bg/10" />
        <div className="absolute inset-0 bg-linear-to-t from-bg via-bg/10 to-transparent" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-bg via-bg/45 to-transparent lg:block" />
      </PortraitStage>

      {/* Editorial rule lines and a caption block over the art (desktop). */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[64%] lg:block">
        <div className="absolute inset-y-0 left-[24%] w-px bg-line" />
        <div className="absolute inset-y-0 left-[50%] w-px bg-line" />
        <div className="absolute inset-y-0 left-[76%] w-px bg-line" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-[6vw] z-0 hidden border-l-2 border-accent pl-4 lg:block"
      >
        <p className="font-display text-3xl font-bold leading-none">No. 01</p>
        <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">Quiet editorial — 2026</p>
      </div>

      <div
        className={`relative z-10 mx-auto flex max-w-[1500px] flex-col justify-end pb-[calc(8.5rem+env(safe-area-inset-bottom))] pt-[calc(32svh+2.5rem)] ${PAD} lg:min-h-svh lg:justify-center lg:pb-24 lg:pt-16`}
      >
        <Reveal className="mb-5 flex items-center gap-3 text-sm text-muted">
          <span className="h-px w-10 bg-accent" aria-hidden="true" />
          {profile.role} · {themes.aizen.layoutName}
        </Reveal>

        <MaskedHeading
          as="h1"
          effect="fade"
          lines={[themes.aizen.name]}
          immediate
          delay={150}
          className="font-display text-[clamp(4rem,24vw,9rem)] font-bold uppercase leading-[0.9] tracking-tight lg:text-[clamp(6.5rem,16vw,15rem)]"
        />

        <Reveal delay={450} className="mt-5 max-w-[30ch] text-xl leading-snug sm:text-2xl">
          <span className="redact">{profile.tagline}</span>
        </Reveal>

        <Reveal delay={700}>
          <dl className="mt-8 grid max-w-md grid-cols-[7.5rem_1fr] gap-x-4 gap-y-2 border-t border-line pt-5 text-sm">
            <dt className="text-muted">Name</dt>
            <dd>{profile.name}</dd>
            <dt className="text-muted">Alias</dt>
            <dd>{profile.alias}</dd>
            <dt className="text-muted">Location</dt>
            <dd>{profile.location}</dd>
            {profile.availability.trim() ? (
              <>
                <dt className="text-muted">Availability</dt>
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
    </section>
  );
}

function Profile() {
  return (
    <section id="profile" className={`border-t border-line py-24 lg:py-36 ${PAD}`}>
      <div className="mx-auto grid max-w-[1300px] gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Reveal className="mb-4 text-sm text-muted">02 — Background</Reveal>
          <MaskedHeading
            effect="fade"
            lines={["About"]}
            className="font-display text-6xl font-bold uppercase leading-[0.95] lg:text-8xl"
          />
          <Reveal delay={200} className="mt-8 max-w-[60ch] space-y-5 text-lg leading-relaxed">
            {profile.about.map((p, i) => (
              <p key={i} className="text-fg/90">{p}</p>
            ))}
          </Reveal>

          <Reveal delay={300} className="mt-12 border-t border-line pt-6">
            <h3 className="text-sm text-muted">Skills</h3>
            <ul className="mt-3 flex min-w-0 flex-wrap gap-2.5 text-[0.95rem]">
              {profile.skills.map((s, i) => (
                <li key={`${s}-${i}`} className="max-w-full break-words border border-line px-3 py-1">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-5 lg:pt-10">
          <figure className="brackets art-frame relative mx-auto aspect-square w-full max-w-[420px] lg:mr-0">
            <i />
            <i />
            <i />
            <i />
            <Image
              src={ART.decor.src}
              alt="Sosuke Aizen with glasses in front of dark red roses"
              fill
              sizes="(min-width: 1024px) 420px, 80vw"
              placeholder="blur"
              blurDataURL={ART.decor.blur}
              loading="lazy"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-bg/40 via-transparent to-transparent" />
            <figcaption className="absolute -bottom-7 left-0 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
              Plate I — The scholar
            </figcaption>
          </figure>

          <figure className="relative ml-auto mt-16 w-full max-w-[240px]">
            <div className="art-frame relative aspect-4/3 overflow-hidden border border-line">
              <Image
                src={ART.extra.src}
                alt="Sosuke Aizen with a butterfly over his face and violet light"
                fill
                sizes="(min-width: 1024px) 240px, 60vw"
                placeholder="blur"
                blurDataURL={ART.extra.blur}
                loading="lazy"
                className="object-cover"
                style={{ objectPosition: "50% 32%" }}
              />
            </div>
            <figcaption className="mt-3 text-right text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
              Plate II — Illusion
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className={`border-t border-line py-20 lg:py-28 ${PAD}`}>
      <div className="mx-auto max-w-[1300px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <ImageText
            text="Projects"
            src={ART.text.src}
            position="50% 55%"
            tint="linear-gradient(180deg, rgba(24,52,112,.3), rgba(12,26,54,.38))"
            className="font-display text-[clamp(2.75rem,15vw,7rem)] font-bold leading-[0.95] lg:text-[clamp(5rem,10vw,10rem)]"
          />
          <p className="max-w-[38ch] pb-2 text-muted">
            Open any entry to read the story. On a computer, point at a row to see its plate.
          </p>
        </div>
        <div className="border-t border-line">
          <EditorialProjects projects={projects} />
        </div>
        {futureProject ? (
          <p className="mt-8 text-muted">
            <span className="font-display text-xl italic text-fg">{futureProject.title}</span> — {futureProject.text}
          </p>
        ) : null}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className={`border-t border-line pb-[calc(8rem+env(safe-area-inset-bottom))] pt-24 lg:pt-36 ${PAD}`}>
      <div className="mx-auto grid max-w-[1300px] gap-12 lg:grid-cols-12 lg:items-end">
        <MaskedHeading
          effect="fade"
          lines={["Get in", "touch"]}
          className="font-display text-[clamp(4rem,18vw,8rem)] font-bold uppercase leading-[0.9] lg:col-span-5 lg:text-[clamp(5rem,9vw,9rem)]"
        />
        <ul className="divide-y divide-line border-y border-line lg:col-span-7">
          {contactLinks.filter((link) => link.href).map((l) => (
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
      <p className="mx-auto mt-16 max-w-[1300px] text-sm text-muted">© {new Date().getFullYear()} {profile.name}</p>
    </section>
  );
}
