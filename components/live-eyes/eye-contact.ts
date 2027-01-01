import { clamp } from "@/lib/math"
import { prefersReducedMotion } from "@/lib/media-queries"

/** How far away, in pixels, something has to be for the eyes to turn to it all the way. */
const FULL_TURN_AT = 220
/** A finger leaves no pointer behind, so after a tap the eyes go back to the front. */
const LOOK_AT_TAP_MS = 2500

const visible = new Set<HTMLElement>()
const blinkTimers = new Map<Element, number>()
let target: { x: number; y: number } | null = null
let frame = 0
let releaseTimer = 0
let observer: IntersectionObserver | undefined

function aim() {
  frame = 0
  // All positions are read before anything is written, so the browser lays the page out once.
  const looks = [...visible].map((eyes) => {
    if (!target) return { eyes, x: 0, y: 0 }
    const box = eyes.getBoundingClientRect()
    const dx = target.x - (box.left + box.width / 2)
    const dy = target.y - (box.top + box.height * 0.4)
    const distance = Math.hypot(dx, dy) || 1
    const turn = clamp(distance / FULL_TURN_AT) / distance
    return { eyes, x: dx * turn, y: dy * turn }
  })
  for (const { eyes, x, y } of looks) {
    eyes.style.setProperty("--look-x", x.toFixed(2))
    eyes.style.setProperty("--look-y", y.toFixed(2))
  }
}

function requestAim() {
  frame ||= requestAnimationFrame(aim)
}

function lookAt(event: PointerEvent) {
  if (prefersReducedMotion()) return
  target = { x: event.clientX, y: event.clientY }
  clearTimeout(releaseTimer)
  if (event.pointerType !== "mouse")
    releaseTimer = window.setTimeout(lookAhead, LOOK_AT_TAP_MS)
  requestAim()
}

function lookAhead() {
  target = null
  requestAim()
}

function followScroll() {
  if (target) requestAim()
}

function blink(eyes: Element) {
  if (!prefersReducedMotion()) {
    const twice = Math.random() < 0.2
    for (const lid of eyes.querySelectorAll(".lid")) {
      lid.animate(
        {
          transform: ["scaleY(1)", "scaleY(0.12)", "scaleY(0.12)", "scaleY(1)"],
          offset: [0, 0.4, 0.55, 1],
        },
        { duration: 210, iterations: twice ? 2 : 1, easing: "ease-in-out" }
      )
    }
  }
  planBlink(eyes, 2200 + Math.random() * 3800)
}

function planBlink(eyes: Element, delay: number) {
  blinkTimers.set(
    eyes,
    window.setTimeout(() => blink(eyes), delay)
  )
}

function hide(eyes: HTMLElement) {
  visible.delete(eyes)
  clearTimeout(blinkTimers.get(eyes))
  blinkTimers.delete(eyes)
}

/** Only eyes on the screen move, so the many characters further down the page cost nothing. */
function onVisibility(entries: IntersectionObserverEntry[]) {
  for (const { target: element, isIntersecting } of entries) {
    const eyes = element as HTMLElement
    if (!isIntersecting) {
      hide(eyes)
    } else if (!visible.has(eyes)) {
      visible.add(eyes)
      planBlink(eyes, 400 + Math.random() * 3000)
      requestAim()
    }
  }
}

function start() {
  observer = new IntersectionObserver(onVisibility)
  // Capture, so that a section that stops its own pointer events still gets looked at.
  addEventListener("pointerdown", lookAt, { capture: true, passive: true })
  addEventListener("pointermove", lookAt, { capture: true, passive: true })
  addEventListener("scroll", followScroll, { passive: true })
  document.documentElement.addEventListener("pointerleave", onLeave)
  return observer
}

/** A finger also "leaves" when it lifts, but then the tap keeps the eyes for a while. */
function onLeave(event: PointerEvent) {
  if (event.pointerType === "mouse") lookAhead()
}

/** Makes one pair of eyes blink and look at the pointer or the last tap. Returns a stop function. */
export function bringToLife(eyes: HTMLElement) {
  const watcher = (observer ??= start())
  watcher.observe(eyes)
  return () => {
    watcher.unobserve(eyes)
    hide(eyes)
  }
}
