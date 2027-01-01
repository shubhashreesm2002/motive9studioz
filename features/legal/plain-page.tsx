import type { ReactNode } from "react"

import { Brand } from "@/components/brand"
import "./plain-page.css"

/** A page of text: the policies, and the pages a buyer lands on after paying. */
export function PlainPage({
  title,
  updated,
  children,
}: {
  title: string
  updated?: string
  children: ReactNode
}) {
  return (
    <main className="plain">
      <Brand />
      <h1>{title}</h1>
      {updated && <p className="when">Last updated {updated}</p>}
      {children}
    </main>
  )
}
