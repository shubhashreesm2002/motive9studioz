"use client"

import type { ComponentPropsWithoutRef, Ref } from "react"
import { tiltHandlers } from "./tilt"
import { useSeen } from "./use-seen"
import { cn } from "@/lib/utils"

type Tag = "article" | "button" | "details" | "div" | "li"

type Props<T extends Tag> = {
  as: T
  /** Position in the row. Neighbours settle one after the other. */
  index: number
  /** Leans towards the pointer by this many degrees. */
  tilt?: number
} & ComponentPropsWithoutRef<T>

/** A block that settles into place when it scrolls into view. */
export function Reveal<T extends Tag>(props: Props<T>) {
  const {
    as,
    index,
    tilt,
    className = "",
    style,
    ...rest
  } = props as Props<"div">
  const [ref, seen] = useSeen<HTMLDivElement>()
  // Every allowed tag takes these props. TypeScript cannot follow that through a generic tag.
  const Component = as as "div"

  return (
    <Component
      ref={ref as Ref<HTMLDivElement>}
      className={cn(className, "rv", seen && "seen")}
      style={{ ...style, "--d": `${(index % 4) * 0.08}s` }}
      {...(tilt ? tiltHandlers(tilt) : {})}
      {...rest}
    />
  )
}
