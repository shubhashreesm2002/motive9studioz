import { Character } from "@/components/character"
import { CheckList } from "@/components/check-list"
import { Reveal } from "@/components/motion/reveal"
import { Host, SectionHeading } from "@/components/section-heading"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { PackScreen } from "./pack-screen"
import { NEEDS, PACK_STEPS } from "./packs"
import "./workflows.css"
import "./pack-screen.css"

export function Workflows() {
  return (
    <section id="how" className="wrap">
      <div className="head">
        <Host job="pacing">How it works</Host>
        <SectionHeading lead="Install it once." rest="Then just ask." />
      </div>
      <div className="flows">
        {PACK_STEPS.map((step, i) => (
          <Reveal as="article" key={step.name} className="fl3" index={i}>
            <Card className="h-full pt-0 [--card-spacing:--spacing(6)]">
              <div className="top" style={{ "--c": step.colour }}>
                <PackScreen step={step.name} />
                <Character id={step.job} />
              </div>
              <CardHeader>
                <CardTitle className="text-xl">
                  <h3>{step.name}</h3>
                </CardTitle>
                <CardDescription className="text-base">
                  {step.text}
                </CardDescription>
              </CardHeader>
            </Card>
          </Reveal>
        ))}
      </div>
      <h3 className="mt-14 mb-6 text-2xl lg:text-3xl">What you need</h3>
      <CheckList items={NEEDS} className="sm:grid-cols-2 lg:grid-cols-3" />
    </section>
  )
}
