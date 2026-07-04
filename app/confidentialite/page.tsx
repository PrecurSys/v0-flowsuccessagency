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
          Marion Junique, micro-entreprise, Montpellier. Pour toute question relative à vos
          données :{" "}
          <a href="mailto:marion@flowsuccessagency.fr" className="underline">
            marion@flowsuccessagency.fr
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection heading="Données collectées">
        <p>Sont collectées uniquement les données que vous nous transmettez volontairement :</p>
        <ul className="ml-4 list-disc">
          <li>
            Via le formulaire de prise de rendez-vous : nom, email, téléphone, ville, secteur
            d&apos;activité et message.
          </li>
        </ul>
        <p className="mt-3">Aucune autre collecte automatique de données personnelles n&apos;est effectuée.</p>
      </LegalSection>

      <LegalSection heading="Finalités et base légale">
        <p>
          Ces données servent à répondre à votre demande de rendez-vous et à vous proposer une
          stratégie adaptée à votre activité. La base légale est votre consentement et
          l&apos;exécution de mesures précontractuelles à votre demande.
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
          Vos données sont destinées uniquement à Marion Junique. Elles sont hébergées via Neon
          (base de données, États-Unis) et les notifications email transitent par Resend
          (États-Unis). Ces prestataires sont soumis aux clauses contractuelles types de la
          Commission européenne. Aucune donnée n&apos;est vendue ni cédée à des tiers à des fins
          commerciales.
        </p>
      </LegalSection>

      <LegalSection heading="Vos droits">
        <p>
          Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de
          limitation, d&apos;opposition et de portabilité de vos données. Pour les exercer, écrivez
          à{" "}
          <a href="mailto:marion@flowsuccessagency.fr" className="underline">
            marion@flowsuccessagency.fr
          </a>
          . Vous pouvez également introduire une réclamation auprès de la CNIL (cnil.fr).
        </p>
      </LegalSection>

      <LegalSection heading="Cookies">
        <p>
          Ce site n&apos;utilise pas de cookies publicitaires ni de traceurs à des fins
          d&apos;audience. Seuls des cookies strictement nécessaires au fonctionnement technique du
          site peuvent être déposés (session, sécurité). Aucun bandeau de consentement
          n&apos;est requis pour ces cookies.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
