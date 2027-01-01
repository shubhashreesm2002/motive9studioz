import type { JobId } from "@/lib/content/jobs"

/** An oval in the 640 by 640 character picture: its centre, and half its width and height. */
export type Oval = { x: number; y: number; rx: number; ry: number }

export type EyeShape = Oval & {
  /** The glass in front of the eye. The eye is not drawn outside it. */
  lens?: Oval
}

/** Where the eyes were in the supplied pictures, measured in pixels. */
export const EYES: Record<JobId, EyeShape[]> = {
  direction: [
    {
      x: 307.3,
      y: 232.7,
      rx: 20.5,
      ry: 31,
      lens: { x: 286.5, y: 227, rx: 47, ry: 49 },
    },
    {
      x: 390.2,
      y: 234.3,
      rx: 16.5,
      ry: 30,
      lens: { x: 424, y: 230.5, rx: 42, ry: 48.5 },
    },
  ],
  shot: [
    { x: 256, y: 240.4, rx: 24.8, ry: 37 },
    { x: 376, y: 240.8, rx: 25, ry: 37 },
  ],
  pacing: [
    { x: 270.9, y: 227.7, rx: 20.5, ry: 31.8 },
    { x: 364.8, y: 228, rx: 20, ry: 32 },
  ],
  // Wears dark sunglasses, so no eyes show.
  captions: [],
  sound: [
    { x: 242.8, y: 346.3, rx: 20, ry: 31.6 },
    { x: 352.8, y: 347.5, rx: 21.6, ry: 32.2 },
  ],
  check: [
    { x: 274.3, y: 324, rx: 15.5, ry: 24.5 },
    { x: 366, y: 324, rx: 15.7, ry: 24.5 },
  ],
}
