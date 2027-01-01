import type { ReactNode } from "react"
import { Character } from "@/components/character"
import { Still } from "@/components/clip"
import type { Drawing, DrawingKind } from "@/lib/content/packs"
import type { ClipName } from "@/lib/content/films"
import type { JobId } from "@/lib/content/jobs"
import { cn } from "@/lib/utils"
import "./style-art.css"

const TALENT: JobId[] = [
  "sound",
  "captions",
  "shot",
  "pacing",
  "direction",
  "check",
]
const FOOTAGE: ClipName[] = [
  "mango",
  "pineapple",
  "orange",
  "trio",
  "range",
  "kebabz",
  "strawberry",
]

function Backdrop({ dark, className }: { dark?: boolean; className?: string }) {
  return <i className={cn("set", dark && "dk", className)} />
}

function StackedWords({ words }: { words: string[] }) {
  return (
    <span className="wds">
      {words.map((word) => (
        <b key={word}>{word}</b>
      ))}
    </span>
  )
}

type Ingredients = {
  /** The character in front of the camera. */
  talent: ReactNode
  /** The product footage. */
  clip: ClipName
}

/** Each style is real footage and character renders with the style drawn on top. */
const DRAWINGS: Record<DrawingKind, (ingredients: Ingredients) => ReactNode> = {
  product: ({ clip }) => (
    <>
      <Still clip={clip} />
      <span className="pillcap">Meet the new one</span>
    </>
  ),
  cgi: ({ clip }) => (
    <>
      <Backdrop dark className="gridded" />
      <b className="mega">
        MOVE
        <br />
        MOVE
        <br />
        MOVE
      </b>
      <span className="float3d">
        <Still clip={clip} />
      </span>
    </>
  ),
  cartoon: ({ talent }) => (
    <>
      <Backdrop />
      <span className="say">But is it worth it?</span>
      {talent}
    </>
  ),
  presenter: ({ talent }) => (
    <>
      <Backdrop />
      {talent}
      <span className="lower">
        <b>Your presenter</b>AI narrator
      </span>
    </>
  ),
  collage: ({ talent, clip }) => (
    <>
      <i className="paper" />
      <span className="cutA">
        <Still clip={clip} />
      </span>
      <span className="cutB">
        <Still clip={clip} />
      </span>
      <span className="stick">{talent}</span>
      <i className="tape" />
    </>
  ),
  behind: ({ talent }) => (
    <>
      <Backdrop />
      <b className="mega solid">
        BIG
        <br />
        IDEA
      </b>
      {talent}
    </>
  ),
  stack: ({ talent }) => (
    <>
      <Backdrop />
      {talent}
      <StackedWords words={["say", "less", "show", "more"]} />
    </>
  ),
  serif: ({ clip }) => (
    <>
      <Still clip={clip} className="dim" />
      <b className="serif">
        The
        <br />
        classic
      </b>
    </>
  ),
  list: ({ talent }) => (
    <>
      <Backdrop />
      {talent}
      <span className="ol">
        <b>
          1<em>Hook</em>
        </b>
        <b>
          2<em>Proof</em>
        </b>
        <b>
          3<em>Ask</em>
        </b>
      </span>
    </>
  ),
  react: ({ talent, clip }) => (
    <>
      <span className="half">
        <Still clip={clip} />
      </span>
      <span className="half bot">
        <Backdrop />
        {talent}
      </span>
    </>
  ),
  saas: ({ clip }) => (
    <>
      <Backdrop />
      <span className="ui">
        <i />
        <i />
        <i />
        <em />
        <em />
        <em />
      </span>
      <span className="uic">
        <Still clip={clip} />
      </span>
    </>
  ),
  ref: () => (
    <>
      <Backdrop dark />
      <span className="dup a">
        <Still clip="orange" />
      </span>
      <span className="dup b">
        <Still clip="mango" />
      </span>
      <b className="to">same style, your product</b>
    </>
  ),
}

/** Small vertical drawing of a video style. */
export function StyleArt({ drawing }: { drawing: Drawing }) {
  const { art, colour, seed } = drawing

  return (
    <span
      className={`art k-${art}`}
      style={{ "--c": colour }}
      aria-hidden="true"
    >
      {DRAWINGS[art]({
        talent: <Character id={TALENT[seed % TALENT.length]} className="tal" />,
        clip: FOOTAGE[seed % FOOTAGE.length],
      })}
    </span>
  )
}
