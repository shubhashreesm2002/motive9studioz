export type JobId =
  "direction" | "shot" | "pacing" | "captions" | "sound" | "check"

export type Job = {
  /** Also the file name of the character in public/assets/team. */
  id: JobId
  name: string
  role: string
  does: string
  note: string
  colour: string
}

/** The six jobs every pack has a guide for, in working order. Each one has its own character. */
export const JOBS: Job[] = [
  {
    id: "direction",
    name: "Direction & Script",
    role: "Sets the hook, the words and the call to action.",
    does: "Decides the point of the video, the first seconds, the exact words and the call to action.",
    note: "Your script stays word for word.",
    colour: "#F5C80C",
  },
  {
    id: "shot",
    name: "Shot, Lighting & Composition",
    role: "Checks framing and light before the edit.",
    does: "Checks framing, headroom, camera angle and light before any editing.",
    note: "A bad shot is fixed or flagged early.",
    colour: "#62BE94",
  },
  {
    id: "pacing",
    name: "Pacing & Edit",
    role: "Cuts dead air and keeps the story moving.",
    does: "Cuts weak takes, orders the story, places jump cuts and B-roll.",
    note: "The best takes stay in.",
    colour: "#E8412F",
  },
  {
    id: "captions",
    name: "Captions, Graphics & Motion",
    role: "Makes it readable on mute.",
    does: "Word-timed captions, titles and graphics that land on the spoken word.",
    note: "Your brand colours are applied.",
    colour: "#A67BD0",
  },
  {
    id: "sound",
    name: "Sound",
    role: "Voice first, with music kept under it.",
    does: "Matches the music, keeps it under the voice and puts effects on key beats.",
    note: "Clean loudness for posting.",
    colour: "#F2660F",
  },
  {
    id: "check",
    name: "Final Check",
    role: "Checks the finished video before you get it.",
    does: "Checks spelling, logo, safe zones, audio and frozen frames.",
    note: "Problems are fixed or reported to you.",
    colour: "#E9D9BC",
  },
]
