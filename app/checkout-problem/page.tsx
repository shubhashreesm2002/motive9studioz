import type { Metadata } from "next"
import { ButtonLink } from "@/components/tracked-link"
import { PlainPage } from "@/features/legal/plain-page"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Checkout did not open | Studio Master by Motive9",
  robots: { index: false },
}

export default function CheckoutProblemPage() {
  return (
    <PlainPage title="The checkout did not open.">
      <p>
        Nothing was charged. Please try again in a few minutes. If it happens
        again, write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or{" "}
        <a href={`https://wa.me/${SITE.whatsapp}`}>message us on WhatsApp</a>{" "}
        and we will help you buy the pack.
      </p>
      <ButtonLink className="mt-7" href="/#pricing">
        Back to pricing
      </ButtonLink>
    </PlainPage>
  )
}
