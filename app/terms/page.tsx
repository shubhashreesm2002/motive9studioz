import type { Metadata } from "next"
import Link from "next/link"
import { PlainPage } from "@/features/legal/plain-page"
import { SiteFooter } from "@/features/site-footer/site-footer"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Terms and licence | Studio Master by Motive9",
  description:
    "What you buy, what you may do with a Studio Master skill pack, and what you may not.",
  alternates: { canonical: "/terms" },
}

export default function TermsPage() {
  return (
    <>
      <PlainPage title="Terms and licence" updated="1 January 2027">
        <p>
          These terms cover the Studio Master skill packs sold by Motive9,
          Karnataka, India. By buying a pack you agree to them. Editing work we
          do for you is agreed separately, in the quote.
        </p>

        <h2>What you buy</h2>
        <p>
          A download with instructions, styles and scripts that a coding agent
          such as Claude Code follows to edit video. It is not an app, a
          subscription or a finished video. The packs are made for and tested in
          Claude Code on Windows.
        </p>
        <p>
          Offers that say “+ editor” also include a licence key for our video
          editor, which runs in your browser. One key works in up to 3 browsers.
          The skills-only offer does not include it.
        </p>
        <p>
          Not included: a Claude plan, a computer that can render video, stock
          footage, and credits for outside AI tools that some styles use.
        </p>

        <h2>Payment and delivery</h2>
        <p>
          Dodo Payments sells the packs as our merchant of record. It takes the
          payment, adds any tax due, sends the invoice and emails your download
          link and any licence key. Its own terms apply to the payment.
        </p>

        <h2>What you may do</h2>
        <ul>
          <li>Install the pack on the computers you use yourself.</li>
          <li>
            Make any number of videos, for yourself or for paying clients.
          </li>
          <li>Change the files for your own use.</li>
        </ul>

        <h2>What you may not do</h2>
        <ul>
          <li>
            Resell, share, publish or give away the pack or changed copies of
            it.
          </li>
          <li>Share your licence key for the editor.</li>
          <li>
            Let other people download it from you. Each person who uses it needs
            their own copy.
          </li>
          <li>
            Put it into a product, course or service that hands the pack’s files
            to others.
          </li>
        </ul>

        <h2>Open-source parts</h2>
        <p>
          The packs include some open-source components. Their licences and
          notices are in the download. Those parts stay under their own
          licences, and nothing in these terms limits the rights those licences
          give you.
        </p>

        <h2>People, brands and references</h2>
        <p>
          You are responsible for what you make. Use only footage, music, logos
          and pictures you have the right to use. Get a person’s clear consent
          before you use their face or voice, or an AI version of them, and tell
          viewers when a presenter is AI. Do not use the packs to deceive people
          or to pretend to be someone else.
        </p>

        <h2>Results</h2>
        <p>
          The work is done by an AI agent on your computer, so results vary with
          your footage, your setup and the agent. We do not promise views, sales
          or a particular result, and changes to Claude Code or other tools may
          affect how a pack works. Check every video before you post it.
        </p>

        <h2>Refunds</h2>
        <p>
          Sales are final, except in the cases in our{" "}
          <Link href="/refunds">refund policy</Link>.
        </p>

        <h2>Our responsibility</h2>
        <p>
          As far as the law allows, the most we owe you for any claim about a
          pack is what you paid for it. Nothing here takes away rights that the
          law gives you and that cannot be waived.
        </p>

        <h2>Law and contact</h2>
        <p>
          The law of India applies, and the courts of Karnataka, India, decide
          disputes, unless the consumer law where you live says otherwise.
          Questions: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      </PlainPage>
      <SiteFooter />
    </>
  )
}
