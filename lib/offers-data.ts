export type Pack = {
  tag: string
  name: string
  recommended: boolean
  hook: string
  price: string
  /** Aide à la décision : "Idéal si..." */
  idealFor: string
  /** En-tête "Tout le pack X, et en plus :" pour les paliers supérieurs */
  inherits?: string
  /** Lignes standards qui montent d'un palier à l'autre */
  items: string[]
  /** Atouts exclusifs du palier, mis en avant visuellement */
  exclusive?: string[]
  result: string
}

export type Combo = {
  name: string
  original: string
  price: string
  save: string
  featured: boolean
  /** Bonus offert (ex: campagne SMS) */
  bonus?: string
}

export type Module = {
  label: string
  benefit: string
  price: string
  kind: 'digital' | 'print' | 'service'
}

export type TargetProfile = {
  icon: string
  title: string
  description: string
}

export type ProblemSolution = {
  problem: string
  consequence: string
  solution: string
}

export type Deliverable = {
  icon: string
  label: string
  description: string
}

export type PricingSummary = {
  engagement: string
  delay: string
  priceRange: string
}

export type SectorData = {
  cmIntro: string
  rcIntro: string
  cm: Pack[]
  rc: Pack[]
  combos: Combo[]
  modules: Module[]
  targetProfiles: TargetProfile[]
  problemSolution: ProblemSolution
  deliverables: Deliverable[]
  pricingSummary: PricingSummary
}

export type SectorKey = 'local' | 'realestate'

export const sectors: { key: SectorKey; label: string }[] = [
  { key: 'local', label: 'Commerces de proximité' },
  { key: 'realestate', label: "Professionnels de l'immobilier" },
]

/** Mention TVA et conditions affichées sous les offres */
export const pricingNote =
  'Tarifs en euros nets de TVA — TVA non applicable, art. 293 B du CGI. Premier engagement de 3 mois pour installer une vraie régularité, puis continuation au mois.'

export const data: Record<SectorKey, SectorData> = {
  local: {
    targetProfiles: [
      { icon: 'coffee', title: 'Coffee shops & restaurants', description: 'Vous voulez que votre terrasse ne désemplisse pas et que vos clients parlent de vous.' },
      { icon: 'scissors', title: 'Salons & instituts', description: 'Vous cherchez à remplir votre agenda et fidéliser une clientèle locale.' },
      { icon: 'shopping-bag', title: 'Boutiques & commerces', description: 'Vous voulez attirer du passage et transformer les curieux en habitués.' },
      { icon: 'cake', title: 'Artisans & métiers de bouche', description: 'Vous misez sur la qualité et le bouche-à-oreille pour grandir.' },
    ],
    problemSolution: {
      problem: 'Vous postez quand vous avez le temps, sans stratégie. Vos clients viennent une fois mais ne reviennent pas forcément.',
      consequence: 'Votre visibilité stagne, vos concurrents prennent la place, et chaque nouveau client vous coûte cher à acquérir.',
      solution: 'Un community management régulier qui attire + une relation client structurée qui fidélise = un business qui tourne sans vous épuiser.',
    },
    deliverables: [
      { icon: 'palette', label: 'Identité visuelle', description: 'Charte graphique, templates, ligne éditoriale adaptée à votre activité.' },
      { icon: 'calendar', label: 'Planning éditorial', description: 'Calendrier de publications et stories planifié chaque mois.' },
      { icon: 'camera', label: 'Contenus visuels', description: 'Photos, vidéos et reels tournés sur place dans votre commerce.' },
      { icon: 'message-circle', label: 'Gestion communauté', description: 'Réponses aux commentaires, messages et avis Google.' },
      { icon: 'bar-chart', label: 'Reporting mensuel', description: 'Bilan chiffré avec recommandations pour le mois suivant.' },
      { icon: 'heart', label: 'Suivi relation client', description: 'Parcours client, points de contact, fidélisation automatisée.' },
    ],
    pricingSummary: {
      engagement: '3 mois minimum',
      delay: 'Démarrage sous 10 jours',
      priceRange: 'De 290€ à 850€/mois',
    },
    cmIntro:
      "Des réseaux sociaux qui travaillent pour vous, même quand vous êtes en plein service. Contenu, image, communauté — on s'occupe de tout.",
    rcIntro:
      "La visibilité, c'est bien. Mais les clients qui restent et qui parlent de vous, c'est encore mieux. La relation client, ça s'entretient.",
    cm: [
      {
        tag: 'CM · Pack 1',
        name: 'Starter',
        recommended: false,
        hook: 'Je lance ma présence en ligne sur de bonnes bases.',
        price: '390€',
        idealFor: 'Idéal si vous souhaitez professionnaliser votre présence sans y consacrer vos soirées.',
        items: [
          'Identité visuelle et ligne éditoriale créées au lancement',
          '8 publications par mois',
          '12 stories par mois',
          '1 séance photo et vidéo sur place',
          '1 reel monté par mois',
          'Réponse aux commentaires et messages',
        ],
        result: 'Une page Instagram et Facebook qui vous ressemble et donne envie.',
      },
      {
        tag: 'CM · Pack 2',
        name: 'Croissance',
        recommended: true,
        hook: "J'attire de nouveaux clients chaque semaine.",
        price: '590€',
        idealFor: 'Idéal si vous publiez déjà ponctuellement mais souhaitez gagner en régularité et en cohérence.',
        inherits: 'Tout le pack Starter, et en plus :',
        items: [
          '12 publications par mois',
          '20 stories par mois',
          '2 séances photo et vidéo sur place',
          '2 reels montés par mois',
        ],
        exclusive: ['Gestion de vos avis Google'],
        result: 'Plus de visibilité, plus de trafic, plus de clients qui poussent votre porte.',
      },
      {
        tag: 'CM · Pack 3',
        name: 'Premium',
        recommended: false,
        hook: 'Je deviens la référence de mon quartier.',
        price: '850€',
        idealFor: 'Idéal si vous souhaitez déléguer entièrement votre communication.',
        inherits: 'Tout le pack Croissance, et en plus :',
        items: [
          '16 publications par mois',
          'Stories publiées tous les jours',
          '4 séances photo et vidéo sur place',
          '4 reels montés par mois',
        ],
        exclusive: [
          'Publicité Instagram et Facebook gérée pour vous',
          'Bilan mensuel et ajustement de votre stratégie',
        ],
        result: 'Vous devenez la référence incontournable de votre quartier.',
      },
    ],
    rc: [
      {
        tag: 'Relation client · Pack 1',
        name: 'Présence',
        recommended: false,
        hook: 'Je prends soin de mes clients après leur visite.',
        price: '290€',
        idealFor: 'Idéal si vous cherchez à soigner l\'après-visite sans alourdir votre quotidien.',
        items: [
          "Demande d'avis Google",
          'Analyse des points de contact',
          'Conseils simples et actions immédiates',
          'Support mensuel',
        ],
        result: 'Vos clients repartent satisfaits et pensent à vous en premier.',
      },
      {
        tag: 'Relation client · Pack 2',
        name: 'Suivi',
        recommended: true,
        hook: 'Je structure ma relation client.',
        price: '490€',
        idealFor: 'Idéal si vous souhaitez organiser votre suivi client et ne laisser personne sans réponse.',
        inherits: 'Tout le pack Présence, et en plus :',
        items: [
          'Outil simple de suivi de vos clients',
          'Identification des moments clés du parcours',
          'Messages adaptés à chaque étape',
        ],
        exclusive: ['Gestion complète de vos avis en ligne'],
        result: 'Une relation client organisée, régulière et sans effort de votre part.',
      },
      {
        tag: 'Relation client · Pack 3',
        name: 'Expérience',
        recommended: false,
        hook: 'Je transforme chaque visite en relation durable.',
        price: '650€',
        idealFor: 'Idéal si vous voulez faire de l\'expérience client votre principale force concurrentielle.',
        inherits: 'Tout le pack Suivi, et en plus :',
        items: [
          'Audit complet du parcours client',
          'Analyse des retours et points de friction',
          'Recommandations stratégiques',
          'Ajustements continus',
        ],
        exclusive: ['Accompagnement personnalisé et bilan mensuel'],
        result: 'Une expérience client qui vous distingue et génère de la fidélité naturelle.',
      },
    ],
    combos: [
      {
        name: 'Pack Starter + Pack Présence',
        original: '680€',
        price: '580€',
        save: '−100€',
        featured: false,
      },
      {
        name: 'Pack Croissance + Pack Suivi',
        original: '1 080€',
        price: '920€',
        save: '−160€',
        featured: true,
        bonus: '1 campagne SMS offerte chaque mois',
      },
      {
        name: 'Pack Premium + Pack Expérience',
        original: '1 500€',
        price: '1 270€',
        save: '−230€',
        featured: false,
      },
    ],
    modules: [
      {
        label: 'Campagne SMS',
        benefit: 'Informez, remerciez ou reprenez contact avec vos clients au bon moment.',
        price: 'sur devis',
        kind: 'digital',
      },
      {
        label: 'Newsletter',
        benefit: 'Gardez le lien avec vos clients entre deux visites.',
        price: 'sur devis',
        kind: 'digital',
      },
      {
        label: 'Petites attentions client',
        benefit: 'Des gestes qui marquent vos clients après un achat ou une visite.',
        price: 'sur devis',
        kind: 'print',
      },
      {
        label: 'Intervention ponctuelle',
        benefit:
          "Événement, inauguration, accompagnement stratégique ou besoin spécifique : je m'adapte à vos besoins.",
        price: 'à partir de 150€',
        kind: 'service',
      },
    ],
  },
  realestate: {
    targetProfiles: [
      { icon: 'home', title: 'Mandataires immobiliers', description: 'Vous travaillez seul et votre image en ligne doit inspirer confiance immédiatement.' },
      { icon: 'building', title: 'Agents indépendants', description: 'Vous voulez vous démarquer de votre réseau et attirer vos propres mandats.' },
      { icon: 'users', title: 'Conseillers en transaction', description: 'Vous cherchez à transformer chaque vente en source de recommandations.' },
      { icon: 'key', title: 'Gestionnaires locatifs', description: 'Vous voulez fidéliser vos propriétaires et attirer de nouveaux biens.' },
    ],
    problemSolution: {
      problem: 'Votre présence en ligne se limite à des annonces. Vos anciens clients vous oublient après la transaction.',
      consequence: 'Vous repartez de zéro à chaque mandat. Pas de recommandation, pas de récurrence, chaque lead coûte cher.',
      solution: 'Une image professionnelle qui attire + un suivi post-vente qui génère des recommandations = des mandats qui viennent à vous.',
    },
    deliverables: [
      { icon: 'palette', label: 'Identité visuelle', description: 'Branding personnel, templates réseaux sociaux, ligne éditoriale immobilier.' },
      { icon: 'camera', label: 'Contenus immobiliers', description: 'Reels de biens, stories quartier, vidéos conseils — tournés avec vous.' },
      { icon: 'star', label: 'Gestion e-réputation', description: 'Avis Google, témoignages clients, réponses aux commentaires.' },
      { icon: 'mail', label: 'Séquences post-vente', description: 'Emails de suivi après chaque transaction pour maintenir le lien.' },
      { icon: 'bar-chart', label: 'Reporting mensuel', description: 'Bilan chiffré : reach, engagement, leads générés, avis collectés.' },
      { icon: 'heart', label: 'Programme de fidélisation', description: 'Relances, anniversaires de vente, actualités marché personnalisées.' },
    ],
    pricingSummary: {
      engagement: '3 mois minimum',
      delay: 'Démarrage sous 10 jours',
      priceRange: 'De 390€ à 950€/mois',
    },
    cmIntro:
      "Votre image en ligne, construite et gérée pour vous. Des contenus qui montrent votre expertise et attirent acquéreurs et vendeurs.",
    rcIntro:
      "Une transaction immobilière, c'est souvent une relation de plusieurs mois. Bien entretenue, elle vous rapporte des mandats pour les années qui suivent.",
    cm: [
      {
        tag: 'CM · Pack 1',
        name: 'Starter',
        recommended: false,
        hook: 'Je soigne ma première impression en ligne.',
        price: '490€',
        idealFor: 'Idéal si vous débutez en ligne et souhaitez poser des bases solides.',
        items: [
          'Identité visuelle et ligne éditoriale créées au lancement',
          '8 publications par mois',
          '12 stories par mois',
          '1 séance photo et vidéo sur place',
          '1 reel monté par mois',
          'Réponse aux commentaires et messages',
        ],
        result: 'Une présence en ligne qui inspire confiance à vos futurs clients.',
      },
      {
        tag: 'CM · Pack 2',
        name: 'Croissance',
        recommended: true,
        hook: "J'attire acquéreurs et vendeurs à ma place.",
        price: '690€',
        idealFor: 'Idéal si vous publiez déjà mais voulez plus de régularité et de contacts entrants.',
        inherits: 'Tout le pack Starter, et en plus :',
        items: [
          '12 publications par mois',
          '20 stories par mois',
          '2 séances photo et vidéo sur place',
          '2 reels montés par mois',
        ],
        exclusive: ['Gestion de vos avis Google'],
        result: 'Plus de contacts, plus de visites, plus de mandats.',
      },
      {
        tag: 'CM · Pack 3',
        name: 'Premium',
        recommended: false,
        hook: 'Je deviens la référence immobilière de mon secteur.',
        price: '950€',
        idealFor: 'Idéal si vous souhaitez déléguer entièrement votre communication et dominer votre secteur.',
        inherits: 'Tout le pack Croissance, et en plus :',
        items: [
          '16 publications par mois',
          'Stories publiées tous les jours',
          '4 séances photo et vidéo sur place',
          '4 reels montés par mois',
        ],
        exclusive: [
          'Publicité Instagram et Facebook gérée pour vous',
          'Bilan mensuel et ajustement de votre stratégie',
        ],
        result: 'Vous devenez le premier mandataire auquel on pense dans votre secteur.',
      },
    ],
    rc: [
      {
        tag: 'Relation client · Pack 1',
        name: 'Essentiel',
        recommended: false,
        hook: 'Je reste présent après chaque vente.',
        price: '390€',
        idealFor: 'Idéal si vous voulez rester présent après chaque transaction et multiplier les recommandations.',
        items: [
          'Email une semaine après la vente pour prendre des nouvelles',
          'Email un mois après avec les bonnes adresses du quartier',
          "Invitation à laisser un avis Google",
        ],
        result: 'Vos clients se souviennent de vous, longtemps après la vente.',
      },
      {
        tag: 'Relation client · Pack 2',
        name: 'Relation durable',
        recommended: true,
        hook: 'Je transforme chaque vente en relation sur le long terme.',
        price: '590€',
        idealFor: 'Idéal si vous souhaitez entretenir la relation avec chaque client sur le long terme.',
        inherits: 'Tout le pack Essentiel, et en plus :',
        items: [
          'Suivi personnalisé de chaque contact (acheteur, vendeur, prospect)',
          'Outil simple pour ne jamais perdre le fil',
          'Messages de suivi adaptés à chaque étape',
        ],
        exclusive: ['Relance des prospects sans nouvelles'],
        result: 'Des clients qui reviennent vers vous pour leur prochain projet.',
      },
      {
        tag: 'Relation client · Pack 3',
        name: 'Recommandation',
        recommended: false,
        hook: 'Je reste présent dans la tête de mes anciens clients.',
        price: '790€',
        idealFor: 'Idéal si votre activité repose en grande partie sur le bouche-à-oreille.',
        inherits: 'Tout le pack Relation durable, et en plus :',
        items: [
          'Emails réguliers pour maintenir le lien avec vos anciens clients',
          'Partage de conseils immobiliers et actualités du marché',
          'Relances des contacts perdus de vue',
        ],
        exclusive: [
          'Suivi personnalisé sur le long terme',
          'Bilan mensuel de votre relation client',
        ],
        result: 'Vous restez la référence à qui vos anciens clients pensent en premier.',
      },
    ],
    combos: [
      {
        name: 'Pack Starter + Pack Essentiel',
        original: '880€',
        price: '750€',
        save: '−130€',
        featured: false,
      },
      {
        name: 'Pack Croissance + Pack Relation durable',
        original: '1 280€',
        price: '1 090€',
        save: '−190€',
        featured: true,
        bonus: '1 campagne SMS offerte chaque mois',
      },
      {
        name: 'Pack Premium + Pack Recommandation',
        original: '1 740€',
        price: '1 480€',
        save: '−260€',
        featured: false,
      },
    ],
    modules: [
      {
        label: 'Campagne SMS',
        benefit: 'Informez, remerciez ou reprenez contact avec vos clients au bon moment.',
        price: 'sur devis',
        kind: 'digital',
      },
      {
        label: 'Newsletter',
        benefit: 'Gardez le lien avec vos clients entre deux transactions.',
        price: 'sur devis',
        kind: 'digital',
      },
      {
        label: 'Petites attentions client',
        benefit: 'Des gestes qui marquent vos clients après une vente ou une signature.',
        price: 'sur devis',
        kind: 'print',
      },
      {
        label: 'Intervention ponctuelle',
        benefit:
          "Événement, inauguration, accompagnement stratégique ou besoin spécifique : je m'adapte à vos besoins.",
        price: 'à partir de 150€',
        kind: 'service',
      },
    ],
  },
}
