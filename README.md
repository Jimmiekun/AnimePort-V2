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
- **Motion:** CSS transitions and keyframes, plus GSAP ScrollTrigger loaded
  lazily only where needed (pinned track and hero scroll fade)
- **Rendering:** Static routes and server-rendered route shells
- **Tests:** Vitest 3.2.7 (`npm test`)
- **Backend:** None; this is a frontend portfolio

The application uses a central theme system and shared components rather than
duplicating the four experiences. Each perspective has its own layout
component, its own section navigation, its own project presentation and its
own motion language.

## Routes and content structure

| Route | Purpose |
|---|---|
| `/` | Four-perspective gateway |
| `/ayanokoji` | Crimson classified-dossier experience |
| `/megumi` | Midnight-blue shadow-panel experience |
| `/aizen` | Pale-blue quiet-editorial experience |
| `/maki` | Forest-green raw-grid experience |

Every perspective shows the same verified content: hero and professional
identity, About, Development approach, projects and contact. Each perspective
keeps its own section order:

- **Ayanokoji:** About → Approach → Projects → Contact
- **Megumi:** About → Projects → Approach → Contact
- **Aizen:** Approach → About → Projects → Contact
- **Maki:** Projects → About → Approach → Contact

The Development approach copy lives in `approach` in `src/content/portfolio.ts`.
It describes an AI-assisted frontend workflow in six steps: planning, UI/UX
decisions, implementation, debugging, testing and refinement. It claims no
clients, qualifications or achievements.

The route switch is static (`dynamicParams = false`) and is defined in
`src/app/[character]/page.tsx`.

## Perspectives

Each perspective has its own layout, typography, navigation, project design,
Development approach presentation, hover language, transition curtain and
scroll-reveal style. None is a recoloured copy of another.

### Ayanokoji — Classified dossier

- **Layout and type:** Framed evidence plate on the right, case-file rows,
  condensed uppercase display type.
- **Navigation:** Desktop left evidence rail (`ScrollIndex` variant `rail`)
  with numbers, growing lines and labels on hover; compact numbered chips at
  the top on phones. The active section follows scroll.
- **Approach:** `AyanokojiApproach` presents a working protocol. The six-step
  list sits beside a sticky "Active directive" panel with bracket corners,
  numbered ticks and a snap-in numeral when the selection changes. On phones
  the selected row opens its practices inline.
- **Projects:** Numbered case-file rows with a redaction sweep, sliding index
  number, brighter stack chips and arrow links.
- **Interaction language:** Sharp, quick `cubic-bezier(0.16, 1, 0.3, 1)` easing;
  redaction-bar CTA wipe; bracket corners that open on image hover; `snap`
  heading masks; left-edge reveals.
- **Transition curtain:** Clip wipe upward.

### Megumi — Shadow panels

- **Layout and type:** Midnight-blue layered slabs behind each section, large
  grotesque display type, hero portrait with caption slab.
- **Navigation:** Floating glass pill at the top with a lit active item;
  scroll-spy highlights the current section.
- **Approach:** `MegumiApproach` stacks six rounded shadow panels. Each panel
  sticks below the one before it as the page scrolls, with offset layers that
  move and glow on hover.
- **Projects:** Desktop pinned horizontal track with a progress line and a
  scroll-snap fallback on smaller screens. Cards are depth-stack slabs
  (`ProjectCard`) with two offset shadow panels, rounded glass, pill chips and
  pill links. The card tilts toward the pointer on a fine pointer.
- **Interaction language:** Soft `cubic-bezier(0.22, 0.61, 0.36, 1)` easing;
  pills lift with a blue glow; rising reveals; layered ghost outlines on
  headings; brightness lift on images.
- **Transition curtain:** Sheet rising from the bottom.

### Aizen — Quiet editorial

- **Layout and type:** Light space, serif display type, thin rules, Plate I and
  Plate II figures.
- **Navigation:** Fixed top hairline bar with serif links and an animated
  underline; scroll-spy marks the active section.
- **Approach:** `AizenApproach` is a six-chapter essay. A sticky margin contents
  list and a reading-progress hairline follow the chapter in view; the active
  chapter and its italic numeral turn accent blue.
- **Projects:** `EditorialProjects`, a numbered editorial list rather than a
  card track. Each row expands like a magazine spread with an animated + / ×
  toggle. On a fine pointer, a floating image plate follows the cursor. On
  touch, the row opens with an inline image.
- **Interaction language:** Slow `cubic-bezier(0.33, 0.15, 0.15, 1)` easing;
  soft capsule CTAs with ink rising from below; slow ink-dissolve reveals;
  italic serif CTA and gentle image zoom.
- **Transition curtain:** Soft curtain from the right.

### Maki — Raw grid

- **Layout and type:** Full-bleed hero, oversized cut name, outline numeral,
  diagonal band and heavy uppercase type.
- **Navigation:** Slanted vertical edge tabs on the right; the active tab slides
  out and fills with accent colour.
- **Approach:** `MakiApproach` is a horizontal snap track of six slanted process
  posters. Swipe or scroll sideways on a touch screen, or use the arrow
  buttons. A counter and slanted progress ticks follow the current poster.
- **Projects:** Poster grid with a wide first card. Cards lift with a hard
  offset shadow, image zoom, accent bar, number shift and title slide. A
  full-bleed field-still strip sits above the grid.
- **Interaction language:** Hard `cubic-bezier(0.85, 0, 0.15, 1)` easing;
  slanted blocks with offset slab shadows; slanted cut heading masks; clipped
  reveals; grayscale-to-colour image hover; tilted settings trigger.
- **Transition curtain:** Diagonal slash from the right.

## Shared visual system

- `src/content/themes.ts` defines palette, fonts, surfaces, contrast values,
  motion signatures and particle settings for every perspective.
- `src/content/artwork.ts` defines the artwork manifest: one image per role
  (`hero`, `text`, `decor`, `extra`) for each perspective, with path, width,
  height and inline blur preview.
- `src/components/layouts/{Ayanokoji,Megumi,Aizen,Maki}Layout.tsx` hold the
  layout-specific composition.
- `src/components/shared/ScrollIndex.tsx` renders the four in-page navigation
  designs (`rail`, `pill`, `hairline`, `edge`) and tracks the active section
  with `IntersectionObserver`.
- `src/components/approach/` holds the four Development approach
  presentations: `AyanokojiApproach.tsx`, `MegumiApproach.tsx`,
  `AizenApproach.tsx` and `MakiApproach.tsx`.
- `src/components/shared/EditorialProjects.tsx` renders Aizen's expandable
  project index and floating preview plate.
- `src/components/shared/ProjectCard.tsx` renders Megumi's depth-stack cards.
- `src/components/shared/HorizontalTrack.tsx` renders Megumi's desktop pinned
  track and the native scroll-snap fallback on touch and reduced motion.
- `src/components/shared/PortraitStage.tsx` renders hero and feature portraits
  with `next/image`, optional blur preview, optional GSAP scroll fade and
  optional image-only classes.
- `src/components/shared/MaskedHeading.tsx` renders line-mask headings with a
  per-perspective `effect` (`snap`, `layers`, `fade`, `cut`) and the `ImageText`
  heading whose letters are filled with a background image.
- `src/components/shared/ThemeScope.tsx` applies the active theme tokens.
- `src/components/shared/ThemeSwitcher.tsx` preserves the persistent
  perspective switcher and dresses it per perspective (file tabs, glowing
  pill, serif bar, slanted tabs).
- `src/components/shared/VisualSettings.tsx` provides the optional visual
  settings popover. It animates open and closed, traps focus, closes on Escape
  and returns focus to its trigger.
- `src/lib/navigate.ts` runs the per-perspective transition curtain before a
  route change; `src/app/template.tsx` plays the perspective arrival animation.
- `src/app/globals.css` defines the shared tokens, the perspective interaction
  system and all motion, surface and accessibility rules.
- `src/app/layout.tsx` includes the no-script fallback styles.

### Interaction system

- Every link and button has hover, focus and press feedback. The easing, press
  response, focus shape and CTA fill differ per perspective.
- Section navigation items have their own active press states.
- Scroll reveals use per-perspective transforms and clips.
- Image frames use per-perspective hover and touch treatments.
- Contact rows draw an accent rule with extra per-perspective motion; text
  links move their arrow on hover.
- Each Development approach section has its own entrance, hover and scroll
  interaction: a protocol selector, a sticky panel stack, an essay with a
  scroll-spy margin, and a horizontal snap track.
- Settings animate open and close; hidden panels are `inert` so they cannot
  take focus.
- Reduced motion turns off reveal transforms, image effects, CTA motion and the
  transition curtain, and keeps all content visible.

### Visual settings

The compact settings control does not alter the default experience:

- **Graphics:** Maximum, Balanced or Low
- **Motion:** System or Reduced
- **Contrast:** Standard or Enhanced

The preference is stored in local storage. Low graphics reduces decorative
atmosphere; Reduced motion disables nonessential animation; Enhanced contrast
strengthens muted text.

## Project showcase

Project data is centralized in `src/content/portfolio.ts`. Each perspective
presents the same five projects in its own way.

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
- The pinned horizontal track uses GSAP only on wide, motion-enabled desktop
  displays. Touch devices, tablets and reduced-motion users receive a native
  scroll-snap row.
- Each perspective loads GSAP only when it uses scroll-linked or pinned motion.
- The page includes a skip link, visible focus states, semantic landmarks,
  labelled controls, `aria-current` for section navigation and reduced-motion
  fallbacks.
- Hidden settings panels and collapsed Aizen project details are `inert`.
- Settings options and mobile navigation controls use touch-sized targets.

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
- Mouse hover, keyboard focus and touch interactions
- Reduced-motion behaviour
- Visual settings persistence
- Project links and source URLs
- Image licensing for all 16 perspective images
