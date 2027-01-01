"use client"

import type { ReactNode } from "react"
import { track } from "@/lib/analytics"

type Props = {
  /** Pack id, or "all". Leave it out when a field named pack is among the children. */
  pack?: string
  className?: string
  children: ReactNode
}

/** Wraps a buy button. Works without scripts: the browser posts it and follows to the payment page. */
export function BuyForm({ pack, className, children }: Props) {
  return (
    <form
      className={className}
      action="/api/checkout"
      method="post"
      onSubmit={(event) =>
        track(
          "checkout_start",
          String(new FormData(event.currentTarget).get("pack"))
        )
      }
    >
      {pack && <input type="hidden" name="pack" value={pack} />}
      {children}
    </form>
  )
}
