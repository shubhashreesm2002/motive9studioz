import type { Metadata } from "next"
import { ButtonLink } from "@/components/tracked-link"
import { PlainPage } from "@/features/legal/plain-page"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Your order | Studio Master by Motive9",
  robots: { index: false },
}

/**
 * Dodo Payments sends the buyer back here with ?status=. Anyone can type that address, so this page
 * only explains what happens next. The files are sent by Dodo, never from here.
 */
export default async function ThankYouPage({
  searchParams,
}: PageProps<"/thank-you">) {
  const { status } = await searchParams
  const help = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>

  if (status === "failed" || status === "cancelled") {
    return (
      <PlainPage title="The payment did not go through.">
        <p>
          You have no pack yet, and no order was made. You can try again, or use
          another way to pay. If money left your account anyway, write to {help}
          .
        </p>
        <ButtonLink className="mt-7" href="/#pricing">
          Back to pricing
        </ButtonLink>
      </PlainPage>
    )
  }

  return (
    <PlainPage title="Thank you. Check your email.">
      <p>
        {status === "succeeded"
          ? "Dodo Payments is sending your receipt and download link to the address you paid with."
          : "As soon as your payment is confirmed, Dodo Payments sends your receipt and download link to the address you paid with. Some payment methods take a little longer."}
      </p>
      <h2>What to do next</h2>
      <ul>
        <li>
          Open the email and download the ZIP. Look in the spam folder if you do
          not see it.
        </li>
        <li>Unzip it, and open PowerShell in that folder.</li>
        <li>
          Run <code>powershell -ExecutionPolicy Bypass -File install.ps1</code>
        </li>
        <li>Restart Claude Code and ask for your first video.</li>
      </ul>
      <h2>If your order includes the editor</h2>
      <ul>
        <li>
          Find your licence key in the email from Dodo Payments. The editor’s
          address is in the same email.
        </li>
        <li>
          Open that address in Chrome or Edge, enter the key and press Unlock.
          One key works in up to 3 browsers.
        </li>
      </ul>
      <p>
        No email after an hour, or a pack that will not install? Write to {help}{" "}
        with the address you paid with.
      </p>
      <ButtonLink className="mt-7" href="/#how">
        See the steps again
      </ButtonLink>
    </PlainPage>
  )
}
