import Image from "next/image"
import Link from "next/link"

import { BuyForm } from "@/components/buy/buy-form"
import { CheckList } from "@/components/check-list"
import { Host, SectionHeading } from "@/components/section-heading"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldLabel } from "@/components/ui/field"
import { Button } from "@/components/ui/kgcraft-button"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { PACKS, PRICES, withEditor } from "@/lib/content/packs"

const INCLUDED = [
  "Every style in the pack, with its full guide",
  "The six job guides and the Final Check",
  "An installer and a PC check for Windows",
  "Your own videos and paid client videos",
]

const EDITOR = [
  "Add a talking clip and pick a style",
  "Captions, big words, zooms and music are layers you can change",
  "Connect your own Claude Code or Codex to ask for edits",
  "Your clip stays on your device",
]

export function Pricing() {
  return (
    <section id="pricing" className="wrap">
      <div className="head">
        <Host job="sound">Pricing</Host>
        <SectionHeading lead="Pay once." rest="Keep the files." />
      </div>
      <div className="grid gap-5 min-[900px]:grid-cols-2">
        <Card className="justify-center bg-secondary [--card-spacing:--spacing(6)] min-[900px]:col-span-2 sm:flex-row sm:items-center sm:[--card-spacing:--spacing(9)]">
          <div className="flex flex-1 flex-col gap-5">
            <CardHeader>
              <CardTitle className="text-2xl">
                <h3>All 8 packs + editor</h3>
              </CardTitle>
              <Price amount={PRICES.all} />
              <CardDescription className="max-w-80 text-base">
                Every kind of video on this page, and the video editor. Bought
                one by one, the eight packs alone come to $
                {PRICES.one * PACKS.length}.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <BuyForm pack="all">
                <Button variant="brand" size="xl" type="submit">
                  Get all 8 packs
                </Button>
              </BuyForm>
            </CardContent>
          </div>
          <Image
            src="/assets/pack/pouch.webp"
            alt=""
            width={480}
            height={618}
            className="order-first mx-auto w-44 rounded-none! sm:order-last sm:mr-9 sm:w-[36%] sm:max-w-64"
          />
        </Card>
        <OnePack
          title="One pack + editor"
          price={PRICES.oneWithEditor}
          text="The skill pack, and the video editor in your browser."
          product={withEditor}
          button="Buy pack + editor"
        />
        <OnePack
          title="One pack, skills only"
          price={PRICES.one}
          text="The skill pack for your own Claude Code. The editor is not included."
          product={(id) => id}
          button="Buy skills only"
        />
      </div>
      <div className="mt-9 grid gap-9 min-[900px]:grid-cols-2 min-[900px]:gap-5">
        <div>
          <h3 className="mb-4 text-xl font-bold">In every pack</h3>
          <CheckList items={INCLUDED} />
        </div>
        <div>
          <h3 className="mb-4 text-xl font-bold">In the editor</h3>
          <CheckList items={EDITOR} />
        </div>
      </div>
      <p className="mt-7 max-w-3xl text-[15px] text-muted-foreground">
        Prices in US dollars. Dodo Payments takes the payment, adds any tax due
        and emails your download link, and your licence key if the editor is
        included. Claude and AI generation credits are not included. Sales are
        final, except for double payments and technical faults: see the{" "}
        <Link href="/refunds" className="underline underline-offset-4">
          refund policy
        </Link>
        .
      </p>
    </section>
  )
}

type OnePackProps = {
  title: string
  price: number
  text: string
  /** Turns a pack's id into the id of the product sold here. */
  product: (packId: string) => string
  button: string
}

function OnePack({ title, price, text, product, button }: OnePackProps) {
  const field = product("which")
  return (
    <Card className="bg-secondary [--card-spacing:--spacing(6)] sm:[--card-spacing:--spacing(9)]">
      <CardHeader>
        <CardTitle className="text-2xl">
          <h3>{title}</h3>
        </CardTitle>
        <Price amount={price} />
        <CardDescription className="text-base">{text}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto">
        <BuyForm className="flex flex-col gap-4">
          <Field>
            <FieldLabel htmlFor={field}>Which pack?</FieldLabel>
            <NativeSelect id={field} name="pack">
              {PACKS.map(({ id, name, kind }) => (
                <NativeSelectOption key={id} value={product(id)}>
                  {name}: {kind}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </Field>
          <Button variant="outline" size="xl" type="submit">
            {button}
          </Button>
        </BuyForm>
      </CardContent>
    </Card>
  )
}

function Price({ amount }: { amount: number }) {
  return (
    <p className="text-[clamp(76px,9vw,128px)] leading-none font-extrabold tracking-[-0.06em]">
      ${amount}
    </p>
  )
}
