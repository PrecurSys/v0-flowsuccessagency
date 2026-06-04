import type { Metadata } from "next"
import { LegalPage, LegalSection } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Mentions légales — Marion",
  robots: { index: false },
}

export default function MentionsLegalesPage() {
  return (
    <LegalPage title="Mentions légales" updatedAt="juin 2026">
      <p className="text-ink-muted">
        Conformément à l’article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans
        l’économie numérique, voici les informations relatives à l’éditeur et à l’hébergeur de ce
        site.
      </p>

      <LegalSection heading="Éditeur du site">
        <p>
          Marion [Nom de famille] — Entrepreneure individuelle (micro-entreprise)
          <br />
          Activité : community management et relation client
          <br />
          Adresse : [adresse], Montpellier
          <br />
          Email : [votre email]
          <br />
          Téléphone : [votre téléphone]
          <br />
          SIRET : en cours d&apos;immatriculation auprès de l&apos;INPI
          <br />
          TVA : non applicable, article 293 B du CGI
        </p>
        <p className="text-[13px]">
          Les mentions entre crochets sont à compléter avec vos informations réelles avant la mise
          en ligne.
        </p>
      </LegalSection>

      <LegalSection heading="Directrice de la publication">
        <p>Marion [Nom de famille].</p>
      </LegalSection>

      <LegalSection heading="Hébergement">
        <p>
          Le site est hébergé par Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis —
          vercel.com.
        </p>
      </LegalSection>

      <LegalSection heading="Propriété intellectuelle">
        <p>
          L’ensemble des contenus présents sur ce site (textes, visuels, créatives, logo) est la
          propriété de Marion [Nom de famille], sauf mention contraire. Toute reproduction ou
          réutilisation sans autorisation préalable est interdite.
        </p>
      </LegalSection>

      <LegalSection heading="Crédits">
        <p>Conception et réalisation du site : Marion [Nom de famille].</p>
      </LegalSection>
    </LegalPage>
  )
}
