export const VEIL_ID = "experience-veil";

const VEIL_MS: Record<string, number> = {
  ayanokoji: 350,
  megumi: 530,
  aizen: 590,
  maki: 410,
  gateway: 370,
};

interface Pusher {
  push: (href: string) => void;
}

/** Time for the curtain to snap to its hidden shape before it starts to cover the page. */
const VEIL_START_DELAY = 20;

function reducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  if (document.documentElement.dataset.motion === "reduced") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Run the destination's transition curtain, then navigate.
 * Each perspective has its own curtain shape (see globals.css).
 * Skipped when reduced motion is requested.
 */
export function goToExperience(router: Pusher, href: string, color: string) {
  const veil = document.getElementById(VEIL_ID);
  if (reducedMotion() || !veil) {
    router.push(href);
    return;
  }
  const segment = href.split("/")[1] ?? "";
  const kind = segment in VEIL_MS ? segment : "gateway";
  // Snap the veil to this curtain's hidden shape with transitions off, so a
  // previous perspective's shape never leaks into the next transition.
  veil.style.transition = "none";
  veil.style.backgroundColor = color;
  veil.dataset.veil = kind;
  veil.dataset.active = "false";
  void veil.offsetWidth;
  veil.style.removeProperty("transition");
  window.requestAnimationFrame(() => {
    veil.dataset.active = "true";
  });
  window.setTimeout(() => router.push(href), VEIL_MS[kind] + VEIL_START_DELAY);
}

export function clearVeil() {
  const veil = document.getElementById(VEIL_ID);
  if (!veil) return;
  veil.dataset.active = "false";
}
