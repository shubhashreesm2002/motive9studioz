import { EnquiryProvider } from "@/components/enquiry/enquiry-provider"
import { FilmPlayerProvider } from "@/components/film-player"
import { Contact } from "@/features/contact/contact"
import { Faq } from "@/features/faq/faq"
import { Films } from "@/features/films/films"
import { Hero } from "@/features/hero/hero"
import { Packs } from "@/features/packs/packs"
import { Pricing } from "@/features/pricing/pricing"
import { SiteFooter } from "@/features/site-footer/site-footer"
import { SiteHeader } from "@/features/site-header/site-header"
import { Team } from "@/features/team/team"
import { Workflows } from "@/features/workflows/workflows"
import { YourParts } from "@/features/your-parts/your-parts"
import { PACKS, PRICES } from "@/lib/content/packs"
import { SITE } from "@/lib/site"
// Keep this last: it adjusts the sections above and relies on coming after their styles.
import "./page-wide.css"

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "#motive9",
      name: "Motive9",
      url: SITE.motive9,
      email: SITE.email,
      telephone: `+${SITE.whatsapp}`,
      address: {
        "@type": "PostalAddress",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      sameAs: [SITE.instagram],
    },
    {
      "@type": "Product",
      name: "Studio Master skill packs",
      description: SITE.description,
      image: `${SITE.url}/assets/og.jpg`,
      brand: { "@id": "#motive9" },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "USD",
        lowPrice: PRICES.one,
        highPrice: PRICES.all,
        offerCount: PACKS.length * 2 + 1,
      },
    },
    {
      "@type": "Service",
      name: "Studio Master video editing",
      serviceType: "Short-form video editing",
      url: SITE.url,
      provider: { "@id": "#motive9" },
      areaServed: ["Bengaluru", "Karnataka", "Worldwide"],
      availableLanguage: ["English", "Kannada"],
    },
  ],
}

export default function HomePage() {
  return (
    <FilmPlayerProvider>
      <EnquiryProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        <a
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-primary focus:p-3 focus:text-primary-foreground"
          href="#parts"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main>
          <Hero />
          <YourParts />
          <Packs />
          <Workflows />
          <Team />
          <Pricing />
          <Films />
          <Faq />
          <Contact />
        </main>
        <SiteFooter />
      </EnquiryProvider>
    </FilmPlayerProvider>
  )
}
