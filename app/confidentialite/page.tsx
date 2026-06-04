import type { Metadata } from "next"
import { LegalPage, LegalSection } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Politique de confidentialité — Marion",
  robots: { index: false },
}

export default function ConfidentialitePage() {
  return (
    <LegalPage title="Politique de confidentialité" updatedAt="juin 2026">
      <p className="text-ink-muted">
        Cette politique explique quelles données personnelles sont collectées sur ce site, dans
        quel but, et quels sont vos droits, conformément au Règlement général sur la protection des
        données (RGPD).
      </p>

      <LegalSection heading="Responsable du traitement">
        <p>
          Marion [Nom de famille], entrepreneure individuelle à Montpellier. Pour toute question
          relative à vos données : [votre email].
        </p>
      </LegalSection>

      <LegalSection heading="Données collectées">
        <p>Sont collectées uniquement les données que vous nous transmettez volontairement :</p>
        <ul className="ml-4 list-disc">
          <li>
            Via le formulaire de prise de rendez-vous : nom, email, téléphone, ville, secteur
            d’activité et message.
          </li>
          <li>Via le formulaire de téléchargement du guide : prénom et email.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="Finalités et base légale">
        <p>
          Ces données servent à répondre à votre demande de rendez-vous, à vous envoyer le guide
          demandé et, le cas échéant, à vous adresser des conseils ou informations. La base légale
          est votre consentement et l’exécution de mesures précontractuelles à votre demande.
        </p>
      </LegalSection>

      <LegalSection heading="Durée de conservation">
        <p>
          Vos données sont conservées le temps nécessaire au traitement de votre demande, puis
          archivées ou supprimées au plus tard 3 ans après notre dernier contact.
        </p>
      </LegalSection>

      <LegalSection heading="Destinataires et sous-traitants">
        <p>
          Vos données sont destinées uniquement à Marion. Elles sont hébergées via Neon (base de
          données) et les notifications email transitent par Resend. Aucune donnée n’est vendue ni
          cédée à des tiers à des fins commerciales.
        </p>
      </LegalSection>

      <LegalSection heading="Vos droits">
        <p>
          Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation,
          d’opposition et de portabilité de vos données. Pour les exercer, écrivez à [votre email].
          Vous pouvez également introduire une réclamation auprès de la CNIL (cnil.fr).
        </p>
      </LegalSection>

      <LegalSection heading="Cookies">
        <p>
          Ce site utilise uniquement des cookies de mesure d’audience anonymisée. Aucun cookie
          publicitaire n’est déposé. Vous pouvez accepter ou refuser via le bandeau prévu à cet
          effet.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
