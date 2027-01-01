"use client"

import { useEffect, useRef } from "react"
import { Clip, playClip } from "@/components/clip"
import type { ClipName } from "@/lib/content/films"
import { isPhone, prefersReducedMotion } from "@/lib/media-queries"

/** A silent loop that plays only while it is on screen. */
export function LoopClip({ clip }: { clip: ClipName }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const video = videoRef.current!
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.at(-1)!.intersectionRatio
        // On phones the clips sit in swipe rows, so only the ones in front play.
        if (visible > (isPhone() ? 0.5 : 0)) playClip(video)
        else video.pause()
      },
      { rootMargin: "80px", threshold: [0, 0.01, 0.5, 0.6] }
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return <Clip ref={videoRef} clip={clip} />
}
