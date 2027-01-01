import type { ReactNode } from "react"
import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/** Short points, each with a tick on yellow. */
export function CheckList({
  items,
  className,
}: {
  items: string[]
  className?: string
}) {
  return (
    <ul className={cn("grid gap-x-8 gap-y-4 font-semibold", className)}>
      {items.map((item) => (
        <CheckItem key={item}>{item}</CheckItem>
      ))}
    </ul>
  )
}

function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand text-brand-foreground">
        <CheckIcon className="size-4" strokeWidth={3} aria-hidden="true" />
      </span>
      {children}
    </li>
  )
}
