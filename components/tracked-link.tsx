"use client"

import type { ComponentProps } from "react"
import type { VariantProps } from "class-variance-authority"

import { buttonVariants } from "@/components/ui/kgcraft-button-variants"
import { track } from "@/lib/analytics"
import { cn } from "@/lib/utils"

/** A link that reports its clicks under the name given in trackAs. */
export function TrackedLink({
  trackAs,
  ...props
}: { trackAs?: string } & ComponentProps<"a">) {
  return (
    <a
      onClick={trackAs ? () => track("cta_click", trackAs) : undefined}
      {...props}
    />
  )
}

/** A tracked link that looks like the button in components/ui/kgcraft-button.tsx. */
export function ButtonLink({
  variant,
  size = "xl",
  className,
  ...props
}: ComponentProps<typeof TrackedLink> & VariantProps<typeof buttonVariants>) {
  return (
    <TrackedLink
      className={cn(
        buttonVariants({ variant, size }),
        "whitespace-nowrap no-underline",
        className
      )}
      {...props}
    />
  )
}
