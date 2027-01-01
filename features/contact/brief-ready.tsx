"use client"

import { useEffect, useRef, useState } from "react"

import { useEnquiry } from "@/components/enquiry/enquiry-provider"
import { ButtonLink } from "@/components/tracked-link"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/kgcraft-button"
import { SITE } from "@/lib/site"

const COPY_LABEL = "Copy message"

/** Takes the place of the form once the brief is written. */
export function BriefReady() {
  const { brief, setBrief } = useEnquiry()
  const panelRef = useRef<HTMLDivElement>(null)
  const messageRef = useRef<HTMLPreElement>(null)
  const resetTimer = useRef<number>(undefined)
  const [copyLabel, setCopyLabel] = useState(COPY_LABEL)

  useEffect(() => {
    if (brief !== null) panelRef.current!.focus()
  }, [brief])

  async function copy() {
    try {
      await navigator.clipboard.writeText(brief!)
      setCopyLabel("Copied")
    } catch {
      getSelection()!.selectAllChildren(messageRef.current!)
      setCopyLabel("Selected, press copy")
    }
    clearTimeout(resetTimer.current)
    resetTimer.current = window.setTimeout(() => setCopyLabel(COPY_LABEL), 2000)
  }

  return (
    <Card ref={panelRef} hidden={brief === null} tabIndex={-1}>
      <CardHeader>
        <CardTitle className="text-2xl">
          <h3>Your message is ready.</h3>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <pre
          ref={messageRef}
          className="rounded-2xl bg-muted p-5 font-sans text-base wrap-anywhere whitespace-pre-wrap"
        >
          {brief}
        </pre>
      </CardContent>
      <CardFooter className="flex-wrap gap-3">
        <ButtonLink
          target="_blank"
          rel="noopener"
          href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(brief ?? "")}`}
        >
          Open in WhatsApp
        </ButtonLink>
        {/* Keeps its place when the label changes to Copied. */}
        <Button
          variant="outline"
          size="xl"
          type="button"
          className="min-w-42"
          onClick={copy}
        >
          {copyLabel}
        </Button>
        <Button
          variant="outline"
          size="xl"
          type="button"
          onClick={() => setBrief(null)}
        >
          Edit
        </Button>
      </CardFooter>
    </Card>
  )
}
