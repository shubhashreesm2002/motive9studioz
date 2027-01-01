import { Host, SectionHeading } from "@/components/section-heading"
import { Crew } from "./crew"
import "./team.css"

export function Team() {
  return (
    <section id="team" className="panelwrap">
      <div className="panel">
        <div className="head">
          <Host job="check">The six jobs</Host>
          <SectionHeading lead="Six jobs" rest="behind every edit." />
          <p>
            Each pack gives the agent a guide for six jobs, from script to final
            check. Tap a character to see its job.
          </p>
        </div>
        <Crew />
      </div>
    </section>
  )
}
