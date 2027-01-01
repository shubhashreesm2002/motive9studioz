import type { Metadata } from "next"
import { PlainPage } from "@/features/legal/plain-page"
import { SiteFooter } from "@/features/site-footer/site-footer"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Privacy policy | Studio Master by Motive9",
  description:
    "What Motive9 learns about you when you visit, buy a pack or send an enquiry.",
  alternates: { canonical: "/privacy" },
}

export default function PrivacyPage() {
  return (
    <>
      <PlainPage title="Privacy" updated="31 December 2026">
        <p>
          Motive9, Karnataka, India, runs this site. There are no accounts here,
          and the site sets no advertising or tracking cookies.
        </p>

        <h2>When you visit</h2>
        <p>
          The site is hosted by Vercel, which keeps short technical logs, such
          as your IP address and browser, to run the service and keep it safe.
        </p>

        <h2>When you buy</h2>
        <p>
          You pay on a page run by Dodo Payments, our merchant of record. It
          collects your name, email, billing details and payment details. We
          never see your full card number. Dodo Payments shows us your name,
          email, country and what you bought, and we use that to help you with
          your order and to keep our accounts.
        </p>

        <h2>When you send an enquiry</h2>
        <p>
          The enquiry form does not send anything to us by itself. It writes a
          message on your own device, and you choose to send it in WhatsApp.
          After that we have your message and number, and WhatsApp’s own privacy
          policy applies too. If you email or message us, we keep the
          conversation so that we can answer.
        </p>

        <h2>Your videos</h2>
        <p>
          The packs run on your computer and do not send your footage to us.
          Your agent, and any outside tool you connect, handle your files under
          their own policies.
        </p>

        <h2>How long, and your rights</h2>
        <p>
          We keep order records as long as tax law requires, and enquiries only
          as long as we need them. We do not sell your details. To see, correct
          or delete what we hold about you, write to{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      </PlainPage>
      <SiteFooter />
    </>
  )
}
