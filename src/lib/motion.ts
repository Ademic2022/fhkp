/** Pointer effects only make sense with a mouse and for users who haven't asked for less motion. */
export function canUsePointerEffects() {
  return window.matchMedia(
    "(pointer: fine) and (prefers-reduced-motion: no-preference)",
  ).matches;
}
