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
import { PACKS, PRICES } from "@/lib/content/packs"

const INCLUDED = [
  "Every style in the pack, with its full guide",
  "The six job guides and the Final Check",
  "An installer and a PC check for Windows",
  "Your own videos and paid client videos",
]

export function Pricing() {
  return (
    <section id="pricing" className="wrap">
      <div className="head">
        <Host job="sound">Pricing</Host>
        <SectionHeading lead="Pay once." rest="Keep the files." />
      </div>
      <div className="grid gap-5 min-[900px]:grid-cols-[7fr_5fr]">
        <Card className="justify-center bg-secondary [--card-spacing:--spacing(6)] sm:flex-row sm:items-center sm:[--card-spacing:--spacing(9)]">
          <div className="flex flex-1 flex-col gap-5">
            <CardHeader>
              <CardTitle className="text-2xl">
                <h3>All 8 packs</h3>
              </CardTitle>
              <Price amount={PRICES.all} />
              <CardDescription className="max-w-80 text-base">
                Every kind of video on this page. Bought one by one, the eight
                packs come to ${PRICES.one * PACKS.length}.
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
        <Card className="bg-secondary [--card-spacing:--spacing(6)] sm:[--card-spacing:--spacing(9)]">
          <CardHeader>
            <CardTitle className="text-2xl">
              <h3>One pack</h3>
            </CardTitle>
            <Price amount={PRICES.one} />
          </CardHeader>
          <CardContent className="mt-auto">
            <BuyForm className="flex flex-col gap-4">
              <Field>
                <FieldLabel htmlFor="which-pack">Which pack?</FieldLabel>
                <NativeSelect id="which-pack" name="pack">
                  {PACKS.map(({ id, name, kind }) => (
                    <NativeSelectOption key={id} value={id}>
                      {name}: {kind}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
              </Field>
              <Button variant="outline" size="xl" type="submit">
                Buy this pack
              </Button>
            </BuyForm>
          </CardContent>
        </Card>
      </div>
      <CheckList
        items={INCLUDED}
        className="mt-9 sm:grid-cols-2 lg:grid-cols-4"
      />
      <p className="mt-7 max-w-3xl text-[15px] text-muted-foreground">
        Prices in US dollars. Dodo Payments takes the payment, adds any tax due
        and emails your download link. Claude and AI generation credits are not
        included. Sales are final, except for double payments and technical
        faults: see the{" "}
        <Link href="/refunds" className="underline underline-offset-4">
          refund policy
        </Link>
        .
      </p>
    </section>
  )
}

function Price({ amount }: { amount: number }) {
  return (
    <p className="text-[clamp(76px,9vw,128px)] leading-none font-extrabold tracking-[-0.06em]">
      ${amount}
    </p>
  )
}
