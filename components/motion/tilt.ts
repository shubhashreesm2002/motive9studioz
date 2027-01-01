import type { PointerEvent } from "react"
import { canHover, prefersReducedMotion } from "@/lib/media-queries"

export const pointerMotionAllowed = () => canHover() && !prefersReducedMotion()

/** Pointer handlers that lean a card towards the pointer. The angles go to CSS as --rx and --ry. */
export function tiltHandlers(degrees: number) {
  return {
    onPointerMove(event: PointerEvent<HTMLElement>) {
      if (!pointerMotionAllowed()) return
      const card = event.currentTarget
      const box = card.getBoundingClientRect()
      const x = (event.clientX - box.left) / box.width - 0.5
      const y = (event.clientY - box.top) / box.height - 0.5
      card.style.setProperty("--ry", `${x * degrees}deg`)
      card.style.setProperty("--rx", `${-y * degrees}deg`)
      card.style.setProperty("--mx", `${x * 100 + 50}%`)
      card.style.setProperty("--my", `${y * 100 + 50}%`)
    },
    onPointerLeave(event: PointerEvent<HTMLElement>) {
      event.currentTarget.style.setProperty("--ry", "0deg")
      event.currentTarget.style.setProperty("--rx", "0deg")
    },
  }
}
