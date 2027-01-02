import type { ClipName } from "./films"
import type { JobId } from "./jobs"

/** US dollars. Shown on the page only: the amount charged is the one set on the Dodo product. */
export const PRICES = { all: 59, oneWithEditor: 39, one: 29 }

/** The drawings in components/style-art. */
export type DrawingKind =
  | "product"
  | "cgi"
  | "cartoon"
  | "presenter"
  | "collage"
  | "behind"
  | "stack"
  | "serif"
  | "list"
  | "react"
  | "saas"
  | "ref"

export type Drawing = {
  name: string
  art: DrawingKind
  colour: string
  /** Picks the character and the footage, so that neighbouring drawings differ. */
  seed: number
}

export type Pack = {
  /** Part of the skill's name, the link to its card, and the Dodo product setting. */
  id: string
  name: string
  /** What kind of video it makes. */
  kind: string
  text: string
  /** The main styles to choose from. big-word-app-cards and youtube-broll-edit are untested, so they are left out. */
  styles: string[]
  host: JobId
  colour: string
} & (
  | { /** Real test videos made with this pack. */ clips: ClipName[] }
  | {
      /** Stands in until there is a test video that can be shown. */ drawings: Drawing[]
    }
)

export const PACKS: Pack[] = [
  {
    id: "cutwright",
    name: "Cutwright",
    kind: "Raw footage and long videos",
    text: "Cuts the dead air out of a raw recording, and turns long videos and podcasts into Reels.",
    styles: [
      "Raw to Retention",
      "Long Video to Reels",
      "Podcast Clips",
      "YouTube Hook Intro",
      "YouTube Simple Cuts",
    ],
    host: "pacing",
    colour: "#F0503C",
    clips: [
      "styles/long-video-to-reels",
      "styles/youtube-hook-intro",
      "styles/youtube-simple-cuts",
    ],
  },
  {
    id: "hushtype",
    name: "Hushtype",
    kind: "Captions for talking clips",
    text: "Captions people can follow on mute, giant words behind your head, and boards or clips above you.",
    styles: [
      "Giant Text Behind Head",
      "Stacked Word Captions",
      "Numbered List Overlay",
      "Demo Board Shorts",
      "Split-Screen Whiteboard",
      "Video-on-Top Reaction",
    ],
    host: "captions",
    colour: "#B9A3F0",
    clips: [
      "styles/giant-text-behind-head",
      "styles/numbered-list-overlay",
      "styles/stacked-word-captions",
    ],
  },
  {
    id: "inkrove",
    name: "Inkrove",
    kind: "Paper, collage and poster looks",
    text: "Cuts you out of your clip and builds a printed world around you: torn paper, posters, scrapbooks.",
    styles: [
      "Retro Poster",
      "Paper Craft",
      "Swiss Blocks",
      "Torn Broadside",
      "Photo Editorial",
      "Scrapbook Collage",
      "Paper Pop-Out",
      "Flower Collage Intro",
    ],
    host: "direction",
    colour: "#F0C46C",
    clips: [
      "styles/paper-craft",
      "styles/swiss-blocks",
      "styles/torn-broadside",
    ],
  },
  {
    id: "glowmere",
    name: "Glowmere",
    kind: "Dark, glass, neon and chrome looks",
    text: "Puts you on a lit stage, with glowing titles, glass cards and metal type that move on your words.",
    styles: [
      "Gold Stage",
      "Magenta Studio",
      "Violet Ribbon",
      "Neon Marquee",
      "Silver HUD",
      "Black-Stage Pop-Out",
      "Glass UI Graphics",
      "Chrome Serif Text",
      "Dark Spotlight Text",
      "Gradient Backdrop",
    ],
    host: "shot",
    colour: "#7FD6C2",
    clips: [
      "styles/gold-stage",
      "styles/violet-ribbon",
      "styles/magenta-studio",
    ],
  },
  {
    id: "voxless",
    name: "Voxless",
    kind: "Faceless explainers",
    text: "Turns a script and a voice-over into an explainer, with nobody on camera.",
    styles: [
      "Museum Poster",
      "Paper Cutout",
      "Clean Grey",
      "Collage",
      "Kinetic type",
    ],
    host: "sound",
    colour: "#F0803C",
    drawings: [
      { name: "Museum Poster", art: "serif", colour: "#F0C46C", seed: 1 },
      { name: "Paper Cutout", art: "collage", colour: "#F4F1E4", seed: 4 },
      { name: "Kinetic type", art: "stack", colour: "#6EC1F5", seed: 2 },
    ],
  },
  {
    id: "castwick",
    name: "Castwick",
    kind: "AI presenters, UGC and avatars",
    text: "Plans and edits presenter videos: your own consented AI presenter, UGC-style ads and cartoon explainers.",
    styles: ["AI presenter", "UGC edit", "AI-cast UGC", "Avatar explainer"],
    host: "direction",
    colour: "#6EC1F5",
    drawings: [
      { name: "AI presenter", art: "presenter", colour: "#B9A3F0", seed: 3 },
      { name: "UGC edit", art: "react", colour: "#F27F9B", seed: 1 },
      { name: "Avatar explainer", art: "cartoon", colour: "#6EC1F5", seed: 4 },
    ],
  },
  {
    id: "pitchloom",
    name: "Pitchloom",
    kind: "Product ads and software demos",
    text: "Launch films, app demos and product ads built from your own product photos and screens.",
    styles: [
      "Product Launch Promo",
      "Software Demo",
      "CGI Hero Product",
      "Pricing Explainer",
    ],
    host: "check",
    colour: "#F27F9B",
    drawings: [
      { name: "CGI Hero Product", art: "product", colour: "#F0803C", seed: 1 },
      { name: "Software Demo", art: "saas", colour: "#6EC1F5", seed: 6 },
      { name: "Product ad", art: "cgi", colour: "#FFF21A", seed: 3 },
    ],
  },
  {
    id: "stylewright",
    name: "Stylewright",
    kind: "Matching a reference",
    text: "Measures how a reference Reel is cut, lit and lettered, then rebuilds that system with your own footage. Never the other person’s clips or script.",
    styles: ["Reference decode and rebuild"],
    host: "check",
    colour: "#C9CCD2",
    drawings: [
      { name: "Reference", art: "ref", colour: "#FFF21A", seed: 0 },
      { name: "Decode", art: "list", colour: "#7FD6C2", seed: 5 },
      { name: "Rebuild", art: "behind", colour: "#F0803C", seed: 3 },
    ],
  },
]

/** The product id of one pack sold together with the video editor. */
export const withEditor = (id: string) => `${id}-editor`

/** What can be bought: every pack with the editor, or one pack with or without it. */
export const isProduct = (id: unknown): id is string =>
  id === "all" ||
  PACKS.some((pack) => id === pack.id || id === withEditor(pack.id))
