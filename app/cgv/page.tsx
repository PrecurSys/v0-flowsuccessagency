import type { Metadata } from "next"
import { LegalPage, LegalSection } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Conditions générales de vente — Marion",
  robots: { index: false },
}

export default function CgvPage() {
  return (
    <LegalPage title="Conditions générales de vente" updatedAt="juin 2026">
      <p className="text-ink-muted">
        Les présentes conditions générales de vente (CGV) encadrent les prestations de community
        management et de relation client proposées par Marion Junique, micro-entreprise (BNC),
        SIREN 105 940 704. Elles sont complétées et précisées dans le devis signé par le client.
      </p>

      <LegalSection heading="1. Prestations">
        <p>
          Les prestations comprennent, selon l&apos;offre choisie : la création de contenu, la
          gestion des réseaux sociaux, la relation client et les modules additionnels décrits sur le
          site. Le détail exact figure sur le devis personnalisé, qui prévaut sur les présentes CGV
          en cas de divergence.
        </p>
      </LegalSection>

      <LegalSection heading="2. Tarifs">
        <p>
          Les tarifs sont indiqués en euros. TVA non applicable, article 293 B du CGI. Les
          abonnements mensuels sont facturés chaque mois à terme échu. Les modules ponctuels sont
          facturés à la commande.
        </p>
      </LegalSection>

      <LegalSection heading="3. Engagement, durée et résiliation">
        <p>
          Les offres d&apos;abonnement font l&apos;objet d&apos;un engagement initial de 3 mois,
          le temps que la stratégie produise ses effets. À l&apos;issue de cette période, le contrat
          se poursuit de mois en mois.
        </p>
        <p className="mt-3">
          <strong>Résiliation par le client :</strong> le client peut résilier avec un préavis de
          30 jours calendaires, notifié par email à{" "}
          <a href="mailto:marion@flowsuccessagency.fr" className="underline">
            marion@flowsuccessagency.fr
          </a>{" "}
          ou par lettre recommandée. Toute période entamée est due.
        </p>
        <p className="mt-3">
          <strong>Résiliation par le prestataire :</strong> en cas de manquement grave du client
          (défaut de paiement de plus de 15 jours, comportement abusif), le contrat pourra être
          résilié de plein droit après mise en demeure restée sans effet sous 8 jours.
        </p>
      </LegalSection>

      <LegalSection heading="4. Modalités de paiement">
        <p>
          Le paiement s&apos;effectue par virement bancaire, à réception de facture, dans un délai
          de 30 jours. Tout retard de paiement entraîne de plein droit, sans mise en demeure
          préalable :
        </p>
        <ul className="ml-4 mt-2 list-disc space-y-1">
          <li>
            des pénalités de retard calculées au taux de trois fois le taux d&apos;intérêt légal en
            vigueur, appliquées sur le montant TTC de la facture impayée ;
          </li>
          <li>
            une indemnité forfaitaire pour frais de recouvrement de <strong>40 €</strong>,
            conformément à l&apos;article L441-10 du Code de commerce.
          </li>
        </ul>
        <p className="mt-3">
          En cas de retard de paiement, les prestations pourront être suspendues jusqu&apos;à
          régularisation complète.
        </p>
      </LegalSection>

      <LegalSection heading="5. Obligations du client">
        <p>
          Le client s&apos;engage à fournir les accès, informations et contenus nécessaires à la
          bonne réalisation des prestations, ainsi qu&apos;à valider les contenus dans des délais
          raisonnables. Le retard de validation imputable au client ne peut être invoqué pour
          justifier une diminution de la facturation.
        </p>
      </LegalSection>

      <LegalSection heading="6. Droit de rétractation">
        <p>
          Les présentes CGV s&apos;adressent exclusivement à des professionnels (B2B). Le droit de
          rétractation prévu à l&apos;article L221-18 du Code de la consommation ne s&apos;applique
          pas aux contrats conclus entre professionnels.
        </p>
      </LegalSection>

      <LegalSection heading="7. Responsabilité">
        <p>
          Marion Junique s&apos;engage à mettre en œuvre tous les moyens nécessaires à la réussite
          des prestations. Il s&apos;agit d&apos;une obligation de moyens et non de résultat : les
          performances dépendent aussi de facteurs externes (algorithmes, marché, implication du
          client). La responsabilité de Marion Junique ne saurait excéder le montant des sommes
          effectivement versées au cours des 3 derniers mois.
        </p>
      </LegalSection>

      <LegalSection heading="8. Droit applicable et litiges">
        <p>
          Les présentes CGV sont soumises au droit français. En cas de litige, une solution amiable
          sera recherchée en priorité. À défaut, les tribunaux compétents de Montpellier seront
          saisis.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
