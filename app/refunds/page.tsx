import type { Metadata } from "next"
import Link from "next/link"
import { PlainPage } from "@/features/legal/plain-page"
import { SiteFooter } from "@/features/site-footer/site-footer"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Refund and cancellation policy | Studio Master by Motive9",
  description:
    "Sales are final, except for double payments and technical faults we cannot fix.",
  alternates: { canonical: "/refunds" },
}

export default function RefundsPage() {
  return (
    <>
      <PlainPage title="Refunds and cancellation" updated="1 January 2027">
        <p>
          Skill packs are digital files that you keep, so sales are final. We do
          not refund a pack because you changed your mind, bought the wrong one
          or do not have the computer or Claude plan it needs. Please read what
          you need on the <Link href="/#how">home page</Link> before you buy.
        </p>

        <h2>When we do refund</h2>
        <ul>
          <li>
            <b>Double payment.</b> You were charged more than once for the same
            order. We refund the extra payment.
          </li>
          <li>
            <b>Technical fault on our side.</b> You paid but could not get the
            files, the files are damaged, the pack does not install on a PC that
            meets the listed needs, or your licence key does not open the
            editor, and we cannot put it right.
          </li>
        </ul>

        <h2>How to ask</h2>
        <p>
          Write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a> within 7
          days of paying. Send the email address you paid with, the payment ID
          from your receipt and, for a fault, a screenshot. We try to fix a
          fault first. An approved refund goes back to the way you paid, through
          Dodo Payments, and the download link and any licence key then stop
          working.
        </p>

        <h2>Cancelling</h2>
        <p>
          A pack is a single payment. There is no subscription, so there is
          nothing to cancel later.
        </p>

        <h2>Your legal rights</h2>
        <p>
          If the law where you live gives you a stronger right to a refund, that
          right still applies.
        </p>
      </PlainPage>
      <SiteFooter />
    </>
  )
}
