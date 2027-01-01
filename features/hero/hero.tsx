import { Fragment } from "react"
import { BuyForm } from "@/components/buy/buy-form"
import { ButtonLink } from "@/components/tracked-link"
import { Button } from "@/components/ui/kgcraft-button"
import { PRICES } from "@/lib/content/packs"
import { StyleRing } from "./style-ring"
import "./hero.css"

const PROOF = [
  "For Claude Code on Windows",
  "Pay once",
  "Use it for client work",
  "You approve the plan before it renders",
]

/** Words that pop in one after the other. `from` is how many words came before these. */
function PoppingWords({ text, from = 0 }: { text: string; from?: number }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <i style={{ animationDelay: `${(from + i) * 0.07}s` }}>{word}</i>
    </Fragment>
  ))
}

export function Hero() {
  return (
    <section id="top" className="hero">
      <h1>
        <PoppingWords text="Teach Claude" />{" "}
        <span>
          <PoppingWords text="to edit your Reels." from={2} />
        </span>
      </h1>
      <p className="lead">
        Studio Master is eight video-editing skill packs. Give Claude Code your
        clip, your script and your voice, pick a style, and get a finished video
        back.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-4 px-5">
        <BuyForm pack="all">
          <Button variant="briskPrimary" size="xl" type="submit">
            Get all 8 packs, ${PRICES.all}
          </Button>
        </BuyForm>
        <ButtonLink variant="outline" href="#packs" trackAs="cta_packs">
          See the packs
        </ButtonLink>
      </div>
      <div className="ringwrap">
        <p className="note n1">
          one raw clip, every style{" "}
          <svg viewBox="0 0 90 60" aria-hidden="true">
            <path d="M6 8q70-8 62 40M56 38l12 12 12-14" />
          </svg>
        </p>
        <StyleRing />
      </div>
      <ul className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-1.5 px-5 text-base font-semibold">
        {PROOF.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </section>
  )
}
