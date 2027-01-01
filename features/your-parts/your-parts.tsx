import { Host, SectionHeading } from "@/components/section-heading"
import { PartsStage } from "./parts-stage"
import "./your-parts.css"

export function YourParts() {
  return (
    <section id="parts" className="panelwrap">
      <div className="panel">
        <div className="head">
          <Host job="direction">Not a template</Host>
          <SectionHeading
            lead="You bring the parts."
            rest="The agent builds the video."
          />
          <p>
            A template gives everyone the same video with different words. A
            skill pack reads what you hand over and times every cut, caption and
            graphic to it.
          </p>
        </div>
        <PartsStage />
      </div>
    </section>
  )
}
