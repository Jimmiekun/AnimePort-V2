# Jason — Cinematic Developer Portfolio

A premium personal developer portfolio built on AnimePort V1. It preserves the
four-character gateway and the distinct Ayanokoji, Megumi, Aizen and Maki
experiences while presenting verified project work and a prominent professional
identity.

## Redesign goals

- Preserve the existing routes, gateway, character layouts and interactions.
- Keep the four environments visually distinct without using a generic template.
- Use original, rights-clear artwork for the redesign.
- Prioritize fast loading, mobile data efficiency and lower-end devices.
- Maintain keyboard access, visible focus states, accessibility contrast and
  reduced-motion support.
- Keep project information factual and limited to verified details.

## Current architecture

- **Framework:** Next.js 16 App Router
- **UI:** React 19
- **Language:** TypeScript 5.9
- **Styling:** Tailwind CSS 4 with shared CSS variables
- **Motion:** GSAP ScrollTrigger, loaded lazily only where needed
- **Rendering:** Static routes and server-rendered route shells
- **Backend:** None; this is a frontend portfolio

The application uses a central theme system and shared components rather than
duplicating the four experiences. Character layouts remain separate so each
environment can keep its own composition and visual language.

## Routes and content structure

| Route | Purpose |
|---|---|
| `/` | Four-character gateway |
| `/ayanokoji` | Crimson classified-dossier experience |
| `/megumi` | Midnight-blue shadow-panel experience |
| `/aizen` | Pale-blue quiet-editorial experience |
| `/maki` | Forest-green raw-grid experience |

Every character experience follows the same content sequence:

1. Hero and professional identity
2. About/profile
3. Project showcase
4. Contact

The route switch is static (`dynamicParams = false`) and is defined in
`src/app/[character]/page.tsx`.

## Character environments

### Ayanokoji

- Crimson-on-charcoal classified dossier
- Fine evidence lines, redaction motion and restrained vignette
- Original abstract cinematic artwork

### Megumi

- Midnight-blue architectural panels
- Cool directional light and layered depth
- Original abstract cinematic artwork

### Aizen

- Pale-blue and white editorial composition
- Strong whitespace, thin rules and quiet typography
- Original abstract cinematic artwork

### Maki

- Forest-green raw-grid system
- Hard geometry, compact labels and controlled atmospheric light
- Original abstract cinematic artwork

## Shared visual system

- `src/content/themes.ts` defines palette, fonts, surfaces and enhanced-contrast
  values for every character.
- `src/components/shared/ThemeScope.tsx` applies the active character tokens.
- `src/app/globals.css` defines shared typography, motion, surface and
  accessibility behavior.
- `src/components/shared/VisualSettings.tsx` provides the optional visual
  settings popover.
- `src/lib/visual-settings.ts` persists Atmosphere, Motion and Contrast choices.
- `src/components/shared/ThemeSwitcher.tsx` preserves the persistent
  character switcher.
- `src/components/shared/HorizontalTrack.tsx` preserves the desktop pinned
  track and native mobile scroll-snap behavior.

### Visual settings

The compact settings control is optional and does not alter the default
experience:

- **Atmosphere:** Full or Calm
- **Motion:** System or Reduced
- **Contrast:** Standard or Enhanced

The preference is stored in local storage. Calm mode reduces decorative
atmosphere, Reduced mode disables nonessential animation, and Enhanced mode
strengthens muted text contrast.

## Project showcase

The project data is centralized in `src/content/portfolio.ts`. The existing
`ProjectCard` and `HorizontalTrack` components render the projects across every
character experience.

The showcase currently contains:

1. [Room 09](https://room09-psi.vercel.app/) — live demo; source repository not
   verified
2. [Luxe](https://jimmiekun.github.io/Luxe/) — [source](https://github.com/Jimmiekun/Luxe)
3. [Glow Hub](https://jimmiekun.github.io/Glow-Hub/) —
   [source](https://github.com/Jimmiekun/Glow-Hub)
4. [Coffee On The Go](https://jimmiekun.github.io/CoffeOnTheGo/) —
   [source](https://github.com/Jimmiekun/CoffeOnTheGo)
5. [Anivora](https://anivora-six.vercel.app/) —
   [source](https://github.com/Jimmiekun/anivora)

Project descriptions and stacks are limited to details verified from the live
projects and repositories. Project preview artwork is original and is not
presented as a live-page screenshot.

## Personal branding

The central profile is defined in `src/content/portfolio.ts`:

- Name and developer role
- Lagos, Nigeria location
- Professional introduction and skills
- GitHub and email links
- Project and contact calls to action

The role and name remain prominent in every character hero, while the
character-specific layouts retain their distinct visual hierarchy.

## Artwork and rights

The redesign uses original vector artwork created for this project:

- `public/images/artwork/ayanokoji.svg`
- `public/images/artwork/megumi.svg`
- `public/images/artwork/aizen.svg`
- `public/images/artwork/maki.svg`
- `public/images/projects/*.svg`

These files contain original abstract compositions and do not use copyrighted
character artwork or third-party imagery. `ASSET_SOURCES.md` records the
rights status and source notes.

Older anime artwork remains in `assets/originals/` and the old
`public/images/ayanokoji`, `megumi`, `aizen` and `maki` directories, but it is
not referenced by the redesigned experience. Those files remain development
material with unverified rights and must not be treated as licensed artwork.

## Performance and accessibility

- SVG environment artwork is resolution-independent and lightweight.
- Project preview artwork is local and resolution-independent.
- `next/image` uses responsive sizing and lazy loading where appropriate.
- The project track uses GSAP only on wide, motion-enabled desktop displays.
- Touch devices, tablets and reduced-motion users receive a native scroll-snap
  track.
- The page includes a skip link, visible focus states, semantic landmarks,
  labelled controls and reduced-motion fallbacks.
- Calm mode removes decorative animation and reduces atmospheric intensity.

## Run locally

Requires Node.js 20.9 or newer.

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validation

```powershell
npm run typecheck
npm run build
```

Before deployment, verify:

- `/`, `/ayanokoji`, `/megumi`, `/aizen` and `/maki`
- Desktop, tablet and mobile layouts
- Keyboard navigation and focus visibility
- Reduced-motion behavior
- Visual settings persistence
- Project links and source URLs
- Production bundle and image loading
