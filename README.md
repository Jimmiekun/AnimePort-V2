# Jason — Cinematic Developer Portfolio (AnimePort V2)

A premium personal developer portfolio built on AnimePort V1. It keeps the
four-perspective gateway — Ayanokoji, Megumi, Aizen and Maki — so JASON has four
distinct ways to present the same verified project work and professional
identity.

The four perspectives belong to JASON. They are visual themes inspired by the
names; they are not profiles of the fictional characters.

## Current architecture

- **Framework:** Next.js 16 App Router
- **UI:** React 19
- **Language:** TypeScript 5.9
- **Styling:** Tailwind CSS 4 with shared CSS variables
- **Motion:** GSAP ScrollTrigger, loaded lazily only where needed
- **Rendering:** Static routes and server-rendered route shells
- **Tests:** Vitest 3.2.7 (`npm test`)
- **Backend:** None; this is a frontend portfolio

The application uses a central theme system and shared components rather than
duplicating the four experiences. Each perspective has its own layout
component so it can keep its own composition, type and motion.

## Routes and content structure

| Route | Purpose |
|---|---|
| `/` | Four-perspective gateway |
| `/ayanokoji` | Crimson classified-dossier experience |
| `/megumi` | Midnight-blue shadow-panel experience |
| `/aizen` | Pale-blue quiet-editorial experience |
| `/maki` | Forest-green raw-grid experience |

Every perspective follows the same content sequence:

1. Hero and professional identity
2. About / profile
3. Project showcase
4. Contact

The route switch is static (`dynamicParams = false`) and is defined in
`src/app/[character]/page.tsx`.

## Perspectives

### Ayanokoji

- Crimson-on-charcoal classified dossier
- Fine evidence lines, redaction motion and restrained vignette
- `snap` heading entrance; evidence plate; About illustration with
  "Appendix 01 — Expression sheet"; "Case files" image-filled heading;
  case-file project rows

### Megumi

- Midnight-blue architectural panels
- Cool directional light and layered depth
- `layers` heading entrance; hero portrait; About illustration;
  "Projects" image-filled heading; layered shadow panels; desktop-only
  "Still 02" contact image (hidden on mobile on purpose)

### Aizen

- Pale-blue and white editorial composition
- Strong whitespace, thin rules and quiet typography
- `fade` heading entrance; hero portrait; Plate I and Plate II editorial
  artwork; "Projects" image-filled heading; scroll-linked portrait fade

### Maki

- Forest-green raw-grid system
- Hard geometry, compact labels and controlled atmospheric light
- `cut` heading entrance; hero portrait; "Projects" image-filled heading;
  "Reference 04 — Field still" strip; "M—02" poster in About

All four perspectives use the same reduced particle settings.

## Shared visual system

- `src/content/themes.ts` defines palette, fonts, surfaces, contrast values
  and reduced particle settings for every perspective.
- `src/content/artwork.ts` defines the artwork manifest: one image per role
  (`hero`, `text`, `decor`, `extra`) for each perspective, with its path,
  width, height and inline blur preview.
- `src/components/layouts/{Ayanokoji,Megumi,Aizen,Maki}Layout.tsx` hold the
  layout-specific composition.
- `src/components/shared/PortraitStage.tsx` renders hero and feature portraits
  with `next/image`, optional blur preview, optional scroll fade and optional
  image-only classes.
- `src/components/shared/MaskedHeading.tsx` renders line-mask headings with a
  per-perspective `effect` (`rise`, `snap`, `layers`, `fade`, `cut`) and the
  `ImageText` heading whose letters are filled with a background image.
- `src/components/shared/ThemeScope.tsx` applies the active theme tokens.
- `src/components/shared/ThemeSwitcher.tsx` preserves the persistent
  perspective switcher.
- `src/components/shared/HorizontalTrack.tsx` preserves the desktop pinned
  track and native mobile scroll-snap behavior.
- `src/components/shared/VisualSettings.tsx` provides the optional visual
  settings popover, and `src/lib/visual-settings.ts` persists its choices.
- `src/app/globals.css` defines shared typography, mask effects, motion,
  surface and accessibility behavior.
- `src/app/layout.tsx` includes the no-script fallback styles.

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

The project data is centralized in `src/content/portfolio.ts`. The
`ProjectCard` and `HorizontalTrack` components render the projects across every
perspective, in this order:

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

The role and name remain prominent in every hero, while each perspective keeps
its own visual hierarchy.

## Artwork structure

### Perspective images (local preview only)

- `src/content/artwork.ts` lists 16 images: 4 perspectives × 4 roles:
  - `hero` — main portrait in the hero
  - `text` — image that fills the "Projects" / "Case files" heading
  - `decor` — decorative image in About / profile
  - `extra` — additional image: Profile plate (Ayanokoji), desktop Contact
    image (Megumi), Profile plate II (Aizen), Projects strip (Maki)
- Files live in `public/images/characters/<perspective>/<role>.webp`
  (converted to WebP; hero images up to 2000 px long edge, others up to
  1400 px).
- None of the 16 images has a verified public reuse licence. They are for
  local preview only. `public/images/characters/` is ignored by Git and must
  not be committed or deployed until permission or a licence is in place.
- `ASSET_SOURCES.md` lists each image with its source page, original creator
  and rights status.
- `artwork-candidates/` holds the source references and review sheets. It is
  local working material, ignored by Git and not served by the site.

### Original vector artwork

- `public/images/artwork/{ayanokoji,megumi,aizen,maki}.svg` — gateway
  backgrounds, created for this project.
- `public/images/projects/*.svg` — project previews, created for this project.

These SVG files are original compositions with no third-party imagery.

### Legacy artwork

Older anime artwork in `assets/originals/` and the old
`public/images/{ayanokoji,megumi,aizen,maki}/` folders is still in the
repository but is not used by the current experience. It has unverified
rights and must not be treated as licensed artwork.

## Performance and accessibility

- Perspective images are WebP with responsive `next/image` sizing, inline blur
  previews and lazy loading where appropriate.
- The project track uses GSAP only on wide, motion-enabled desktop displays.
- Touch devices, tablets and reduced-motion users receive a native scroll-snap
  track, and reduced-motion rules keep all content visible.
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

Local preview needs the 16 WebP files in `public/images/characters/`. They are
ignored by Git, so a fresh clone will not have them. Copy them from the
reviewed sources before local preview.

## Validation

```powershell
npm run typecheck
npm test
npm run build
```

Before public deployment, verify:

- `/`, `/ayanokoji`, `/megumi`, `/aizen` and `/maki`
- Desktop, tablet and mobile layouts
- Keyboard navigation and focus visibility
- Reduced-motion behavior
- Visual settings persistence
- Project links and source URLs
- Image licensing for all 16 perspective images
