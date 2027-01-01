import Link from "next/link"

import { LogoMark } from "@/components/logo-mark"

/** Logo and name, linked to the top of the home page. */
export function Brand({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Studio Master by Motive9, home"
      className="flex min-h-11 items-center gap-3 text-lg tracking-tight no-underline"
    >
      <LogoMark className="w-14" />
      <b className={className}>Studio Master</b>
    </Link>
  )
}
