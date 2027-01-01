import Link from "next/link"

import { LogoMark } from "@/components/logo-mark"
import { Separator } from "@/components/ui/separator"
import { SITE } from "@/lib/site"

const LINKS = [
  { href: "/#packs", label: "Packs" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#work", label: "Done for you" },
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
  { href: "/refunds", label: "Refunds" },
  { href: `mailto:${SITE.email}`, label: "Email" },
  { href: SITE.instagram, label: "Instagram" },
  { href: SITE.motive9, label: "Motive9" },
]

export function SiteFooter() {
  return (
    <footer className="flex flex-col gap-6 bg-secondary px-(--g) pt-10 pb-9 text-[15px]">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <LogoMark className="w-24 shrink-0" />
          <p>
            Studio Master by Motive9
            <br />
            Karnataka, India. Serving Bengaluru and overseas.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5">
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="flex min-h-11 min-w-11 items-center font-semibold transition-colors hover:text-muted-foreground"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <Separator />
      <p className="text-muted-foreground">
        © 2026 Motive9. All rights reserved. Claude is a trademark of Anthropic,
        which does not make or endorse Studio Master.
      </p>
    </footer>
  )
}
