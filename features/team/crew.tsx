"use client"

import { useState } from "react"
import { Character } from "@/components/character"
import { Reveal } from "@/components/motion/reveal"
import { ButtonLink } from "@/components/tracked-link"
import { track } from "@/lib/analytics"
import { JOBS, type Job, type JobId } from "@/lib/content/jobs"

/** A card for each job. One at a time can be open to show what the job does. */
export function Crew() {
  const [openId, setOpenId] = useState<JobId | null>(null)

  function toggle(job: Job) {
    setOpenId(job.id === openId ? null : job.id)
    track("job_click", job.name)
  }

  return (
    <div className="crew">
      {JOBS.map((job, i) => (
        <Reveal
          as="button"
          key={job.id}
          className={job.id === openId ? "ag on" : "ag"}
          index={i}
          tilt={12}
          style={{ "--c": job.colour }}
          aria-pressed={job.id === openId}
          onClick={() => toggle(job)}
        >
          <Character id={job.id} />
          <span className="nm">
            <b>{job.name}</b>
            <span>{job.role}</span>
          </span>
          <span className="io">
            <em>The job</em>
            {job.does}
            <em>Good to know</em>
            {job.note}
          </span>
        </Reveal>
      ))}
      <Reveal as="div" className="ag you" index={JOBS.length} tilt={12}>
        <b>And you.</b>
        <p>
          You approve the plan before a long render, and nothing that costs
          money starts without your yes.
        </p>
        <ButtonLink className="self-start" href="#pricing" trackAs="cta_team">
          See the price
        </ButtonLink>
      </Reveal>
    </div>
  )
}
