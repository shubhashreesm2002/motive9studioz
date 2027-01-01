"use client"

import { useRef } from "react"
import { Character } from "@/components/character"
import { Clip } from "@/components/clip"
import { JOBS } from "@/lib/content/jobs"
import type { ClipName } from "@/lib/content/films"
import { useRingSpin } from "./use-ring-spin"

/** Style, its clip, and the pack it comes in. All made from the same recording. */
const STYLES: [name: string, clip: ClipName, pack: string][] = [
  ["Retro Poster", "styles/retro-poster", "inkrove"],
  ["Gold Stage", "styles/gold-stage", "glowmere"],
  ["Paper Craft", "styles/paper-craft", "inkrove"],
  ["Giant Text", "styles/giant-text-behind-head", "hushtype"],
  ["Silver HUD", "styles/silver-hud", "glowmere"],
  ["Swiss Blocks", "styles/swiss-blocks", "inkrove"],
  ["Violet Ribbon", "styles/violet-ribbon", "glowmere"],
  ["Photo Editorial", "styles/photo-editorial", "inkrove"],
  ["Magenta Studio", "styles/magenta-studio", "glowmere"],
  ["Torn Broadside", "styles/torn-broadside", "inkrove"],
  ["Neon Marquee", "styles/neon-marquee", "glowmere"],
  ["Scrapbook", "styles/scrapbook-collage", "inkrove"],
]

/** Every style twice, so that the ring is long enough to fill the screen. */
const CARDS = [...STYLES, ...STYLES]

const goToPack = (pack: string) =>
  document.getElementById(pack)!.scrollIntoView()

/** Ring of looping previews seen from the inside. Drag it, or use the arrow keys, to spin. */
export function StyleRing() {
  const ringRef = useRef<HTMLDivElement>(null)
  const spin = useRingSpin(ringRef, CARDS.length)

  return (
    <div
      ref={ringRef}
      id="ring"
      className="stylering"
      tabIndex={0}
      role="group"
      aria-label="The same clip in twelve styles. Use the left and right arrow keys to spin, and Enter to go to the pack."
      onDragStart={(event) => event.preventDefault()}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault()
          spin.turn(event.key === "ArrowLeft" ? 1 : -1)
        }
        if (event.key === "Enter" && event.target === event.currentTarget) {
          goToPack(CARDS[spin.frontCard()][2])
        }
      }}
    >
      <div className="cyl">
        {CARDS.map(([name, clip, pack], i) => (
          // Hidden until useRingSpin has given every card its place.
          <div key={i} className="rc" style={{ visibility: "hidden" }}>
            <Character id={JOBS[i % JOBS.length].id} eager />
            <button
              tabIndex={-1}
              aria-label={`${name}, go to its pack`}
              onClick={() => !spin.wasDragged() && goToPack(pack)}
            >
              <Clip clip={clip} />
              <small>{name}</small>
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
