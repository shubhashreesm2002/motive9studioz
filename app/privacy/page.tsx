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
      <PlainPage title="Privacy" updated="1 January 2027">
        <p>
          Motive9, Karnataka, India, runs this site. Signing in is your choice:
          you can look around and buy without it. We set no advertising or
          tracking cookies.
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

        <h2>If you sign in with Google</h2>
        <p>
          Google gives us your name, email address and account number, and never
          your password. We keep them with the day you joined and whether you
          came from this site or the editor. We use them to see how many people
          use Studio Master and to help you. One cookie on the editor’s address
          keeps you signed in for 90 days, and this site remembers in your
          browser that you signed in. The list is kept by Cloudflare. Write to
          us and we will delete your entry.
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

        <h2>If you use the editor</h2>
        <p>
          Your clip is edited in your browser and is not uploaded to us. The
          editor is hosted by Cloudflare, which keeps short technical logs. It
          sets one cookie that holds your licence key, so that you stay
          unlocked, and checks the key with Dodo Payments about once a day. It
          downloads its speech and picture tools from Hugging Face, jsDelivr and
          Google, which see your IP address. If you connect Claude Code or
          Codex, that app receives the words, the timings and any still pictures
          it asks to see.
        </p>

        <p>
          The editor also counts when it is opened and when a video is made or
          exported, with the name of the style. If you are signed in, the count
          is kept with your entry. If not, it is kept without anything that says
          who you are. Your clips, file names and words are never part of it.
        </p>

        <h2>How long, and your rights</h2>
        <p>
          We keep order records as long as tax law requires, sign-in entries
          until you ask us to delete them, and enquiries only as long as we need
          them. We do not sell your details. To see, correct or delete what we
          hold about you, write to{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      </PlainPage>
      <SiteFooter />
    </>
  )
}
