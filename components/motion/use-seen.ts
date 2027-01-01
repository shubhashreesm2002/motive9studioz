import { useEffect, useRef, useState } from "react"

/** Turns true, once, when the element has come up into the screen. */
export function useSeen<T extends Element>() {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        setSeen(true)
        observer.disconnect()
      },
      { rootMargin: "0px 0px -9% 0px" }
    )
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [])

  return [ref, seen] as const
}
