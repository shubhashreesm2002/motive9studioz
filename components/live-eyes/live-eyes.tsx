"use client"

import { useEffect, useRef, type CSSProperties } from "react"
import type { JobId } from "@/lib/content/jobs"
import { bringToLife } from "./eye-contact"
import { EYES, type Oval } from "./eye-shapes"
import "./live-eyes.css"

const PICTURE: Oval = { x: 320, y: 320, rx: 320, ry: 320 }

/** Places one oval inside another. */
const place = (oval: Oval, within: Oval): CSSProperties => ({
  left: `${((oval.x - oval.rx - (within.x - within.rx)) / (within.rx * 2)) * 100}%`,
  top: `${((oval.y - oval.ry - (within.y - within.ry)) / (within.ry * 2)) * 100}%`,
  width: `${(oval.rx / within.rx) * 100}%`,
  height: `${(oval.ry / within.ry) * 100}%`,
})

type Props = { job: JobId; style?: CSSProperties }

/** A character's eyes, laid over its picture. They blink, and look where the visitor points or taps. */
export function LiveEyes({ job, style }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (ref.current) return bringToLife(ref.current)
  }, [job])

  if (EYES[job].length === 0) return null

  return (
    <span
      ref={ref}
      className={`eyes eyes-${job}`}
      style={style}
      aria-hidden="true"
    >
      {EYES[job].map((eye, i) => {
        const frame = eye.lens ?? PICTURE
        return (
          <span
            key={i}
            className={eye.lens && "lens"}
            style={place(frame, PICTURE)}
          >
            <span className="eye" style={place(eye, frame)}>
              <span className="lid" />
            </span>
          </span>
        )
      })}
    </span>
  )
}
