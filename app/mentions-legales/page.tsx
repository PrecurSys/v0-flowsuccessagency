import type { Metadata } from "next"
import { LegalPage, LegalSection } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Mentions légales — Flow Success Agency",
  robots: { index: false },
}

export default function MentionsLegalesPage() {
  return (
    <LegalPage title="Mentions légales" updatedAt="juin 2026">
      <p className="text-ink-muted">
        Conformément à l&apos;article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans
        l&apos;économie numérique, voici les informations relatives à l&apos;éditeur et à
        l&apos;hébergeur de ce site.
      </p>

      <LegalSection heading="Éditeur du site">
        <p>
          Marion Junique — Micro-entreprise (BNC)
          <br />
          Activité : community management et relation client
          <br />
          Adresse : 8 Rue de la poste, 34760 Boujan-sur-Libron
          <br />
          Email :{" "}
          <a href="mailto:marion@flowsuccessagency.fr" className="underline">
            marion@flowsuccessagency.fr
          </a>
          <br />
          Téléphone : 07 56 81 55 21
          <br />
          SIREN : 105940704
          <br />
          SIRET : 10594070400015
          <br />
          TVA : non applicable, article 293 B du CGI
        </p>
      </LegalSection>

      <LegalSection heading="Directrice de la publication">
        <p>Marion Junique.</p>
      </LegalSection>

      <LegalSection heading="Hébergement">
        <p>
          Le site est hébergé par Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789,
          États-Unis — vercel.com.
        </p>
      </LegalSection>

      <LegalSection heading="Propriété intellectuelle">
        <p>
          L&apos;ensemble des contenus présents sur ce site (textes, visuels, créatives, logo) est la
          propriété de Marion Junique, sauf mention contraire. Toute reproduction ou réutilisation
          sans autorisation préalable est interdite.
        </p>
      </LegalSection>

      <LegalSection heading="Crédits">
        <p>Conception et réalisation du site : Marion Junique — Flow Success Agency.</p>
      </LegalSection>
    </LegalPage>
  )
}
