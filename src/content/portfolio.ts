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
