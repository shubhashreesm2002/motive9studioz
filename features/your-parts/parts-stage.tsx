"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { Still } from "@/components/clip"
import { LoopClip } from "@/components/loop-clip"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type { ClipName } from "@/lib/content/films"
import { prefersReducedMotion } from "@/lib/media-queries"

type Result = { style: string; pack: string; clip: ClipName }

/** The same recording each time. Only the request changes. */
const RESULTS: Result[] = [
  { style: "Retro Poster", pack: "inkrove", clip: "styles/retro-poster" },
  { style: "Gold Stage", pack: "glowmere", clip: "styles/gold-stage" },
  { style: "Paper Craft", pack: "inkrove", clip: "styles/paper-craft" },
  {
    style: "Giant Text",
    pack: "hushtype",
    clip: "styles/giant-text-behind-head",
  },
]

/** How long each result stays before the next one, until the visitor picks one. */
const TURN = 5200

const PARTS = [
  {
    name: "Your clip",
    text: "Phone footage is fine.",
    picture: <Still clip="styles/youtube-simple-cuts" />,
  },
  {
    name: "Your script",
    text: "Kept word for word.",
    picture: (
      <span className="lines">
        <i />
        <i />
        <i />
        <i />
      </span>
    ),
  },
  {
    name: "Your voice",
    text: "Every move lands on it.",
    picture: (
      <span className="wave">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
    ),
  },
  {
    name: "Your illustrations",
    text: "Drawings, photos, logo, screens.",
    picture: (
      <svg viewBox="0 0 60 60">
        <path d="M6 48 24 24l12 14 7-8 11 18Z" />
        <circle cx="43" cy="16" r="6" />
      </svg>
    ),
  },
]

/** The buyer's own parts run into the agent, and a finished video comes out. */
export function PartsStage() {
  const stageRef = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(0)
  const [picked, setPicked] = useState(false)
  const { style, pack, clip } = RESULTS[shown]

  useEffect(() => {
    if (picked || prefersReducedMotion()) return
    let timer: ReturnType<typeof setInterval>
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer)
      if (!entry.isIntersecting) return
      timer = setInterval(
        () => setShown((now) => (now + 1) % RESULTS.length),
        TURN
      )
    })
    observer.observe(stageRef.current!)
    return () => {
      clearInterval(timer)
      observer.disconnect()
    }
  }, [picked])

  return (
    <div ref={stageRef} className="parts">
      <ul className="bring">
        {PARTS.map(({ name, text, picture }, i) => (
          <li key={name} style={{ "--i": i }}>
            <span className="pic" aria-hidden="true">
              {picture}
            </span>
            <span>
              <b>{name}</b>
              {text}
            </span>
          </li>
        ))}
      </ul>
      <div className="agent">
        <Image src="/assets/pack/pouch.webp" alt="" width={480} height={618} />
        <p key={style} className="say">
          Use my {pack[0].toUpperCase() + pack.slice(1)} skill on this clip.{" "}
          {style} style, and keep my words.
        </p>
      </div>
      <div className="out">
        <div className="screen" key={clip}>
          <LoopClip clip={clip} />
        </div>
      </div>
      <div className="tries">
        <p>Same clip. Ask for a different style:</p>
        <ToggleGroup
          variant="solid"
          size="xl"
          className="flex-wrap justify-center"
          aria-label="Choose a style to see"
          deselectable={false}
          value={[style]}
          onValueChange={([next]) => {
            setPicked(true)
            setShown(RESULTS.findIndex((result) => result.style === next))
          }}
        >
          {RESULTS.map((result) => (
            <ToggleGroupItem key={result.style} value={result.style}>
              {result.style}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
    </div>
  )
}
