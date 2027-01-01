"use client"

import { useEffect, useRef } from "react"
import { Character } from "@/components/character"
import type { JobId } from "@/lib/content/jobs"
import { pointerMotionAllowed } from "./tilt"

type Props = { job: JobId; className: string }

/** A large character that turns to face the pointer, wherever it is on the page. */
export function LeanCharacter({ job, className }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!pointerMotionAllowed()) return
    const lean = (event: PointerEvent) => {
      const turn = (event.clientX / innerWidth - 0.5) * 26
      const nod = (event.clientY / innerHeight - 0.5) * -14
      ref.current!.style.transform = `perspective(700px) rotateY(${turn}deg) rotateX(${nod}deg)`
    }
    addEventListener("pointermove", lean, { passive: true })
    return () => removeEventListener("pointermove", lean)
  }, [])

  return (
    <div ref={ref} className={className}>
      {/* The key replays the entrance when the character changes. */}
      <Character key={job} id={job} />
    </div>
  )
}
