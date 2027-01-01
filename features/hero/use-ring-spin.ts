import { useEffect, useRef, type RefObject } from "react"
import { playClip } from "@/components/clip"
import { isPhone, prefersReducedMotion } from "@/lib/media-queries"

/** Cards further round than this are behind the viewer. */
const VISIBLE_ANGLE = 72

/** The speeds below are per frame at 60 frames a second. Other screens are scaled to match. */
const FRAME = 1000 / 60

/** A press held still for this long, in milliseconds, lets go without a throw. */
const REST = 80

type Spin = {
  /** Turns the ring by a number of cards. */
  turn: (cards: number) => void
  /** Index of the card facing the viewer. */
  frontCard: () => number
  /** Whether the last press moved the ring, so that it should not count as a click. */
  wasDragged: () => boolean
}

/**
 * Places the cards on the inside of a cylinder and spins it: slowly by itself, with the pointer
 * while dragging, and a card at a time from the keyboard. Runs outside React, once per frame.
 */
export function useRingSpin(
  ringRef: RefObject<HTMLDivElement | null>,
  count: number
): Spin {
  const spinRef = useRef<Spin>(null)

  useEffect(() => {
    const ring = ringRef.current!
    const cylinder = ring.querySelector<HTMLElement>(".cyl")!
    const cards = [...ring.querySelectorAll<HTMLElement>(".rc")]
    const videos = cards.map((card) => card.querySelector("video")!)
    const playing = cards.map(() => false)

    const calm = prefersReducedMotion()
    const connection = (navigator as { connection?: { saveData?: boolean } })
      .connection
    const saveData = connection?.saveData ?? false
    const step = 360 / count

    let rotation = 0
    let velocity = 0
    let target: number | null = null
    let dragX: number | null = null
    let pointer: number | null = null
    let dragged = 0
    let lastMove = 0
    let lastTick = 0
    let onScreen = true
    let frame = 0

    /** Angle of a card from the front, between -180 and 180. */
    const angleOf = (i: number) =>
      ((((i * step + rotation) % 360) + 540) % 360) - 180

    const setPlaying = (i: number, on: boolean) => {
      if (calm || playing[i] === on) return
      playing[i] = on
      if (on) playClip(videos[i])
      else videos[i].pause()
    }

    /** Every card in view plays. A phone shows only a few, so the ones past its edges wait. */
    const mayPlay = (angle: number, radius: number, width: number) => {
      if (!onScreen || saveData) return false
      const centre = radius * Math.sin((Math.abs(angle) * Math.PI) / 180)
      return !isPhone() || centre - width / 2 < innerWidth / 2
    }

    const place = () => {
      const width = cards[0].offsetWidth
      const radius = (width * 1.13) / (2 * Math.tan(Math.PI / count))
      cylinder.style.setProperty("--rz", `${radius}px`)
      cards.forEach((card, i) => {
        const angle = angleOf(i)
        const visible = Math.abs(angle) < VISIBLE_ANGLE
        setPlaying(i, visible && mayPlay(angle, radius, width))
        card.style.visibility = visible ? "visible" : "hidden"
        if (visible)
          card.style.transform = `rotateY(${-angle}deg) translateZ(${-radius}px)`
      })
    }

    const tick = (now: number) => {
      const frames = lastTick ? Math.min(3, (now - lastTick) / FRAME) : 1
      lastTick = now
      if (dragX === null) {
        if (target !== null) {
          rotation += (target - rotation) * (1 - 0.88 ** frames)
          if (Math.abs(target - rotation) < 0.05) target = null
        } else {
          rotation += (velocity + (calm ? 0 : -0.045)) * frames
          velocity *= 0.95 ** frames
        }
        place()
      }
      frame = requestAnimationFrame(tick)
    }

    const startDrag = (event: PointerEvent) => {
      if (pointer !== null) return // a second finger
      pointer = event.pointerId
      dragX = event.clientX
      dragged = 0
      velocity = 0
      target = null
    }
    const drag = (event: PointerEvent) => {
      if (dragX === null || event.pointerId !== pointer) return
      lastMove = event.timeStamp
      const turned = (event.clientX - dragX) * 0.1
      dragX = event.clientX
      dragged += Math.abs(turned)
      rotation += turned
      velocity = turned
      place()
    }
    const endDrag = (event: PointerEvent) => {
      if (event.pointerId !== pointer) return
      if (event.timeStamp - lastMove > REST) velocity = 0
      pointer = null
      dragX = null
    }

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      cancelAnimationFrame(frame)
      lastTick = 0
      if (onScreen) frame = requestAnimationFrame(tick)
      else cards.forEach((_, i) => setPlaying(i, false))
    })

    spinRef.current = {
      turn(cardCount) {
        target = (target ?? rotation) + cardCount * step
      },
      frontCard() {
        const distances = cards.map((_, i) => Math.abs(angleOf(i)))
        return distances.indexOf(Math.min(...distances))
      },
      wasDragged: () => dragged >= 1,
    }

    place()
    observer.observe(ring)
    ring.addEventListener("pointerdown", startDrag)
    addEventListener("pointermove", drag)
    addEventListener("pointerup", endDrag)
    addEventListener("pointercancel", endDrag)
    addEventListener("resize", place)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      ring.removeEventListener("pointerdown", startDrag)
      removeEventListener("pointermove", drag)
      removeEventListener("pointerup", endDrag)
      removeEventListener("pointercancel", endDrag)
      removeEventListener("resize", place)
    }
  }, [ringRef, count])

  return {
    turn: (cards) => spinRef.current?.turn(cards),
    frontCard: () => spinRef.current?.frontCard() ?? 0,
    wasDragged: () => spinRef.current?.wasDragged() ?? false,
  }
}
