"use client"

import { useEffect, useSyncExternalStore } from "react"

import { buttonVariants } from "@/components/ui/kgcraft-button-variants"
import { cn } from "@/lib/utils"
import { SITE } from "@/lib/site"

const KEY = "signed-in"

const answer = () => new URLSearchParams(location.search).get("signed")
const isSignedIn = () =>
  answer() === "in" ||
  (answer() !== "out" && localStorage.getItem(KEY) === "yes")
/** Signing in or out in another tab shows here too. */
const subscribe = (changed: () => void) => {
  addEventListener("storage", changed)
  return () => removeEventListener("storage", changed)
}

/**
 * Sign in with Google. The editor's server does it and sends people back here with ?signed=in, out or no.
 * This page only remembers that it happened: nothing here is locked. Hidden until the editor's address is set.
 */
export function SignIn({ className }: { className?: string }) {
  const signedIn = useSyncExternalStore(subscribe, isSignedIn, () => false)

  // Remembers the answer, and takes it out of the address.
  useEffect(() => {
    const signed = answer()
    if (!signed) return
    if (signed === "in") localStorage.setItem(KEY, "yes")
    if (signed === "out") localStorage.removeItem(KEY)
    const url = new URL(location.href)
    url.searchParams.delete("signed")
    history.replaceState(history.state, "", url)
  }, [])

  if (!SITE.editor) return null
  return (
    <form
      method={signedIn ? "post" : "get"}
      action={`${SITE.editor}/${signedIn ? "logout?from=site" : "login"}`}
    >
      {!signedIn && <input type="hidden" name="from" value="site" />}
      <button
        type="submit"
        className={cn(
          buttonVariants({ variant: "outline", size: "lg" }),
          "px-5 text-base whitespace-nowrap",
          className
        )}
      >
        {signedIn ? "Sign out" : "Sign in"}
      </button>
    </form>
  )
}
