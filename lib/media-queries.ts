/* Read these in effects and event handlers only: there is no window on the server. */
export const prefersReducedMotion = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches
export const canHover = () => matchMedia("(hover: hover)").matches
export const isPhone = () => matchMedia("(max-width: 700px)").matches
