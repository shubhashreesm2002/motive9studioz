import { BuyForm } from "@/components/buy/buy-form"
import { Character } from "@/components/character"
import { LoopClip } from "@/components/loop-clip"
import { Reveal } from "@/components/motion/reveal"
import { Host, SectionHeading } from "@/components/section-heading"
import { StyleArt } from "@/components/style-art/style-art"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/kgcraft-button"
import { PACKS, PRICES, type Pack } from "@/lib/content/packs"
import "./packs.css"

export function Packs() {
  return (
    <section id="packs" className="wrap">
      <div className="head">
        <Host job="captions">The packs</Host>
        <SectionHeading
          lead="Eight packs."
          rest="Each one is a kind of video."
        />
      </div>
      <div className="grid gap-5 min-[900px]:grid-cols-2">
        {PACKS.map((pack, i) => (
          <Reveal
            as="article"
            key={pack.id}
            id={pack.id}
            className="pk"
            index={i % 2}
          >
            <PackCard pack={pack} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function PackCard({ pack }: { pack: Pack }) {
  return (
    <Card className="h-full gap-5 pt-0 [--card-spacing:--spacing(6)]">
      <Samples pack={pack} />
      <CardHeader className="relative gap-1">
        <Character
          id={pack.host}
          className="absolute! -top-16 right-4 z-2 w-24! sm:-top-20 sm:w-28!"
        />
        <CardTitle className="text-3xl">
          <h3>{pack.name}</h3>
        </CardTitle>
        <CardDescription className="text-base font-bold text-foreground">
          {pack.kind}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5 text-base">
        <p className="text-muted-foreground">{pack.text}</p>
        <ul className="flex flex-wrap gap-1.5">
          {pack.styles.map((style) => (
            <Badge
              key={style}
              variant="secondary"
              className="h-7 px-3 text-sm"
              render={<li />}
            >
              {style}
            </Badge>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="mt-auto">
        <BuyForm pack={pack.id}>
          <Button variant="outline" size="xl" type="submit">
            Buy {pack.name}, ${PRICES.one}
          </Button>
        </BuyForm>
      </CardFooter>
    </Card>
  )
}

/** Three videos fanned out on the pack's colour, or drawings until there are videos. */
function Samples({ pack }: { pack: Pack }) {
  const isReal = "clips" in pack
  return (
    <div className="reel" style={{ "--c": pack.colour }}>
      {isReal
        ? pack.clips.map((clip) => (
            <span key={clip} className="shot">
              <LoopClip clip={clip} />
            </span>
          ))
        : pack.drawings.map((drawing) => (
            <span key={drawing.name} className="shot">
              <StyleArt drawing={drawing} />
            </span>
          ))}
      <Badge
        variant="outline"
        className="absolute bottom-3.5 left-4 z-2 h-7 bg-background px-3"
      >
        {isReal
          ? "Real videos made with this pack"
          : "Illustration, no sample video yet"}
      </Badge>
    </div>
  )
}
