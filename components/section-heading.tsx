"use client"

import { Fragment } from "react"
import { Character } from "@/components/character"
import { useSeen } from "@/components/motion/use-seen"
import type { JobId } from "@/lib/content/jobs"

/** Words that rise one after the other. `from` is how many words came before these. */
function RisingWords({ text, from = 0 }: { text: string; from?: number }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <i className="wd">
        <i style={{ transitionDelay: `${(from + i) * 0.055}s` }}>{word}</i>
      </i>
    </Fragment>
  ))
}

/** Section heading in two tones: the lead in full colour, the rest quieter or highlighted. */
export function SectionHeading({ lead, rest }: { lead: string; rest: string }) {
  const [ref, seen] = useSeen<HTMLHeadingElement>()
  return (
    <h2 ref={ref} className={seen ? "seen" : undefined}>
      <RisingWords text={lead} />{" "}
      <span>
        <RisingWords text={rest} from={lead.split(" ").length} />
      </span>
    </h2>
  )
}

/** Small section label introduced by one of the six characters. */
export function Host({ job, children }: { job: JobId; children: string }) {
  const [ref, seen] = useSeen<HTMLParagraphElement>()
  return (
    <p ref={ref} className={seen ? "host seen" : "host"}>
      <Character id={job} />
      {children}
    </p>
  )
}
