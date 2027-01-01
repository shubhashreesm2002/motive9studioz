import { LeanCharacter } from "@/components/motion/lean-character"
import { SectionHeading } from "@/components/section-heading"
import { TrackedLink } from "@/components/tracked-link"
import { SITE } from "@/lib/site"
import { BriefForm } from "./brief-form"
import { BriefReady } from "./brief-ready"

const LINKS = [
  {
    label: `WhatsApp ${SITE.whatsappLabel}`,
    trackAs: "whatsapp",
    href: `https://wa.me/${SITE.whatsapp}`,
    target: "_blank",
    rel: "noopener",
  },
  { label: SITE.email, trackAs: "email", href: `mailto:${SITE.email}` },
  { label: "Message on Instagram", trackAs: "instagram", href: SITE.instagram },
  { label: "Visit the Motive9 site", trackAs: "site", href: SITE.motive9 },
]

export function Contact() {
  return (
    <section id="contact" className="pt-[clamp(72px,9vw,120px)]">
      <div className="panel grid items-center gap-x-15 gap-y-10 rounded-b-none px-(--g) min-[900px]:grid-cols-[5fr_6fr]">
        <div>
          <LeanCharacter
            className="-mt-8 -ml-10 w-[min(340px,70vw)] transition-transform duration-300"
            job="direction"
          />
          <SectionHeading
            lead="Send one clip."
            rest="See what six jobs do to it."
          />
          <p className="mt-4">
            Fill in what you know. It opens in WhatsApp as a ready-written
            message, and you press send.
          </p>
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {LINKS.map(({ label, ...link }) => (
              <TrackedLink
                key={label}
                className="flex min-h-11 items-center font-semibold underline underline-offset-4"
                {...link}
              >
                {label}
              </TrackedLink>
            ))}
          </p>
        </div>
        <BriefForm />
        <BriefReady />
      </div>
    </section>
  )
}
