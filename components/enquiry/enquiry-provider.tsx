"use client"

import { createContext, use, useState, type ReactNode } from "react"

/** The two offers: we edit it, or they edit with a skill pack. */
export const WANTS = [
  "Editing done for me",
  "To ask about a skill pack",
] as const
export type Want = (typeof WANTS)[number]
export const [WANTS_EDITING, WANTS_PACK] = WANTS

export const UNDECIDED = "Not sure yet"

function useEnquiryState() {
  const [division, setDivision] = useState(UNDECIDED)
  const [style, setStyle] = useState("")
  const [want, setWant] = useState<Want>(WANTS_EDITING)
  /** The finished WhatsApp message, or null while the form is being filled in. */
  const [brief, setBrief] = useState<string | null>(null)

  return {
    division,
    setDivision,
    style,
    setStyle,
    want,
    setWant,
    brief,
    setBrief,
  }
}

const EnquiryContext = createContext<ReturnType<typeof useEnquiryState> | null>(
  null
)

export function EnquiryProvider({ children }: { children: ReactNode }) {
  return <EnquiryContext value={useEnquiryState()}>{children}</EnquiryContext>
}

export function useEnquiry() {
  const enquiry = use(EnquiryContext)
  if (!enquiry) throw new Error("useEnquiry needs an EnquiryProvider above it")
  return enquiry
}
