import type { JobId } from "@/lib/content/jobs"

type PackStep = { name: string; job: JobId; colour: string; text: string }

/** The pack used as the example on all three phones. */
export const EXAMPLE_SKILL = "studio-master-glowmere"

/** How a skill pack works. Each step has a phone screen under the same name in pack-screen.tsx. */
export const PACK_STEPS: PackStep[] = [
  {
    name: "Download the ZIP",
    job: "direction",
    colour: "#7FD6C2",
    text: "The link comes by email after you pay. Each ZIP holds one skill, its styles, the six job guides and an installer.",
  },
  {
    name: "Install it once",
    job: "pacing",
    colour: "#B9A3F0",
    text: "Unzip it, run install.ps1 and restart Claude Code. A second script checks that your PC has everything it needs.",
  },
  {
    name: "Ask for your video",
    job: "captions",
    colour: "#6EC1F5",
    text: "Name the skill, point to your clip and say which style you want. You approve the plan before Claude renders the video.",
  },
]

export const NEEDS = [
  "A Windows PC. The packs are not made for Mac yet",
  "Claude Code, on a Claude plan that includes it",
  "About 10 GB of free disk space for the video tools",
  "Node.js, FFmpeg and Python. All are free, and the installer can add them for you",
  "AI presenter, CGI and AI-cast UGC styles use outside tools. You pay those providers yourself",
  "A little patience: a short video takes the PC several minutes to render",
]
