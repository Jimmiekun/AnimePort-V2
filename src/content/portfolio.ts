/**
 * ONE FILE TO EDIT. All copy, links and projects live here.
 *
 * Content and links for the Ayanokoji portfolio experience.
 * Keep links empty until a verified URL is available.
 */

export interface Profile {
  name: string;
  alias: string;
  role: string;
  location: string;
  tagline: string;
  availability: string;
  about: string[];
  skills: string[];
}

export interface ContactLink {
  label: string;
  handle: string;
  href: string; // Empty until a verified URL is available.
}

export interface ApproachStep {
  id: string;
  title: string;
  summary: string;
  practices: string[];
}

export interface ApproachContent {
  intro: string;
  steps: ApproachStep[];
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  status: "live" | "in-progress" | "in-development";
  stack: string[];
  /** Path under /public, e.g. "/images/projects/my-site.webp" (16:10 works best). Empty uses in-development artwork. */
  screenshot: string;
  screenshotAlt: string;
  liveUrl: string; // Empty URLs are not displayed.
  sourceUrl: string; // Empty URLs are not displayed.
}

export const profile: Profile = {
  name: "JASON",
  alias: "Jason",
  role: "Self-taught developer",
  location: "Lagos, Nigeria",
  tagline: "Self-taught developer building real projects.",
  availability: "",
  about: [
    "I'm a self-taught developer based in Lagos, Nigeria. I learn by building real projects.",
  ],
  skills: ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "GSAP"],
};

export const approach: ApproachContent = {
  intro:
    "AI assistants are part of my workflow from the first outline to the final review. They help me move faster, but I stay responsible for the plan, the code and the result. These are the six steps I use to design, build, test and improve each product.",
  steps: [
    {
      id: "plan",
      title: "Plan the problem",
      summary: "I start with the problem and the main action, not with the page.",
      practices: [
        "Define the user, the one main job and what is out of scope.",
        "Ask AI for options, risks and missing questions; I choose the direction.",
        "Write the sections, copy and links before styling begins.",
      ],
    },
    {
      id: "design",
      title: "Decide the interface",
      summary: "I shape hierarchy first and add decoration later.",
      practices: [
        "Set layout, type scale, spacing and colour roles for desktop and phone.",
        "Check contrast, focus states, reading order and reduced motion early.",
        "Use AI for critique and alternatives, then make the final call myself.",
      ],
    },
    {
      id: "build",
      title: "Build in small pieces",
      summary: "I keep components small and read every line that ships.",
      practices: [
        "Keep copy in one content file and shared tokens for colour, type and motion.",
        "Ask AI to draft a component, then read it, rename it and cut what is not needed.",
        "Build the simple version first; add motion after the layout works.",
      ],
    },
    {
      id: "debug",
      title: "Debug the cause",
      summary: "I reproduce a problem before I change any code.",
      practices: [
        "Check the real page in a browser at desktop and phone widths.",
        "Use AI to narrow the cause, then fix it at the source, not at the symptom.",
        "Keep one problem per change so regressions are easy to spot.",
      ],
    },
    {
      id: "test",
      title: "Test like a user",
      summary: "A passing build is one check, not proof that the product works.",
      practices: [
        "Run typecheck, tests and a production build.",
        "Try mouse, keyboard, touch width, settings and reduced motion by hand.",
        "Confirm every link, image and section works, and record what was not tested.",
      ],
    },
    {
      id: "refine",
      title: "Refine and cut",
      summary: "I remove noise until the main point is clear.",
      practices: [
        "Compare screens side by side and remove dead code, unused styles and duplicate rules.",
        "Tune motion, easing and spacing so each view feels like one system.",
        "Ask AI for a fresh review, then verify each warning before changing code.",
      ],
    },
  ],
};

const githubLink: ContactLink = {
  label: "GitHub",
  handle: "Jimmiekun",
  href: "https://github.com/Jimmiekun",
};

export const contactLinks: ContactLink[] = [
  ...(githubLink.href ? [githubLink] : []),
  { label: "Email", handle: "ugoamadijason40@gmail.com", href: "mailto:ugoamadijason40@gmail.com" },
];

export const projects: Project[] = [
  {
    id: "room-09",
    title: "Room 09",
    summary:
      "A comic-book mystery across seven chapters. Inspect objects, solve puzzles, talk to characters and open locks, with graphics settings, audio controls and a phone light mode.",
    status: "live",
    stack: ["React 19.3.1"],
    screenshot: "/images/projects/room-09.svg",
    screenshotAlt: "Original project preview artwork for Room 09",
    liveUrl: "https://room09-psi.vercel.app/",
    sourceUrl: "",
  },
  {
    id: "luxe",
    title: "Luxe",
    summary:
      "A Lagos beauty-services booking site for braids, wigs, nails and lashes, with a gallery and direct WhatsApp booking.",
    status: "live",
    stack: ["HTML", "CSS"],
    screenshot: "/images/projects/luxe.svg",
    screenshotAlt: "Original project preview artwork for Luxe",
    liveUrl: "https://jimmiekun.github.io/Luxe/",
    sourceUrl: "https://github.com/Jimmiekun/Luxe",
  },
  {
    id: "glow-hub",
    title: "Glow Hub",
    summary:
      "A responsive cosmetics showcase with product cards and direct retailer links, plus a personal creator and about section.",
    status: "live",
    stack: ["HTML", "CSS", "JavaScript"],
    screenshot: "/images/projects/glow-hub.svg",
    screenshotAlt: "Original project preview artwork for Glow Hub",
    liveUrl: "https://jimmiekun.github.io/Glow-Hub/",
    sourceUrl: "https://github.com/Jimmiekun/Glow-Hub",
  },
  {
    id: "coffee-on-the-go",
    title: "Coffee On The Go",
    summary:
      "An interactive 3D coffee experience for selecting a coffee profile and sending a custom order to WhatsApp.",
    status: "live",
    stack: ["HTML", "Tailwind CSS", "JavaScript", "Google Model Viewer"],
    screenshot: "/images/projects/coffee-on-the-go.svg",
    screenshotAlt: "Original project preview artwork for Coffee On The Go",
    liveUrl: "https://jimmiekun.github.io/CoffeOnTheGo/",
    sourceUrl: "https://github.com/Jimmiekun/CoffeOnTheGo",
  },
  {
    id: "anivora",
    title: "Anivora",
    summary:
      "A cinematic anime discovery platform with search, trailer previews, character exploration, seasonal browsing and a watchlist.",
    status: "live",
    stack: ["React 18.3.1", "TypeScript", "Vite", "React Router DOM", "Framer Motion", "Tailwind CSS"],
    screenshot: "/images/projects/anivora.svg",
    screenshotAlt: "Original project preview artwork for Anivora",
    liveUrl: "https://anivora-six.vercel.app/",
    sourceUrl: "https://github.com/Jimmiekun/anivora",
  },
];

/** Shown as the last card in every project track. Set to null to hide it. */
export const futureProject: { title: string; text: string } | null = null;

export const siteMeta = {
  title: "Jason — Developer portfolio",
  description: "Self-taught developer in Lagos, Nigeria. A cinematic portfolio of practical web projects.",
};
