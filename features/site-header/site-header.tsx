"use client"

import { useEffect, useState } from "react"
import { MenuIcon } from "lucide-react"

import { Brand } from "@/components/brand"
import { ButtonLink } from "@/components/tracked-link"
import { Button } from "@/components/ui/kgcraft-button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

import { SignIn } from "./sign-in"

const LINKS = [
  { id: "parts", label: "Not a template" },
  { id: "packs", label: "Packs" },
  { id: "how", label: "How it works" },
  { id: "pricing", label: "Pricing" },
  { id: "work", label: "Done for you" },
  { id: "faq", label: "FAQ" },
]

/** The linked section crossing a line 40% down the screen. */
function findCurrentSection() {
  const line = innerHeight * 0.4
  return LINKS.findLast(({ id }) => {
    const box = document.getElementById(id)!.getBoundingClientRect()
    return box.top < line && box.bottom > line
  })?.id
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [current, setCurrent] = useState<string>()

  useEffect(() => {
    const update = () => {
      setScrolled(scrollY > 20)
      setCurrent(findCurrentSection())
    }
    update()
    addEventListener("scroll", update, { passive: true })
    addEventListener("resize", update)
    return () => {
      removeEventListener("scroll", update)
      removeEventListener("resize", update)
    }
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-20 flex items-center gap-2 border-b px-(--g) py-3.5 lg:grid lg:grid-cols-[1fr_auto_1fr]",
        scrolled ? "bg-background" : "border-transparent"
      )}
    >
      <Brand className="max-sm:hidden" />
      <nav
        aria-label="Main"
        className="hidden rounded-full bg-secondary p-1 lg:flex"
      >
        {LINKS.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={id === current ? "location" : undefined}
            className="flex min-h-11 items-center rounded-full px-3 text-sm font-semibold whitespace-nowrap transition-colors hover:bg-background aria-[current]:bg-background xl:px-4 xl:text-[15px]"
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-2 justify-self-end">
        <SignIn className="max-lg:hidden" />
        <ButtonLink
          href="#pricing"
          trackAs="cta_nav"
          size="lg"
          className="px-5 text-base"
        >
          Get the packs
        </ButtonLink>
      </div>
      <Sheet>
        <SheetTrigger
          render={
            <Button
              variant="outline"
              size="lg"
              className="w-11 px-0 lg:hidden"
            />
          }
        >
          <MenuIcon className="size-5" aria-hidden="true" />
          <span className="sr-only">Menu</span>
        </SheetTrigger>
        <SheetContent className="lg:hidden">
          <SheetHeader>
            <SheetTitle>Menu</SheetTitle>
          </SheetHeader>
          <nav aria-label="Main" className="flex flex-col px-3">
            {LINKS.map(({ id, label }) => (
              <SheetClose
                key={id}
                render={<a href={`#${id}`} />}
                className="flex min-h-14 items-center rounded-2xl px-3 text-xl font-semibold active:bg-muted"
              >
                {label}
              </SheetClose>
            ))}
          </nav>
          <div className="px-6 pt-2">
            <SignIn />
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
