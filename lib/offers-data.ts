export type Pack = {
  tag: string
  name: string
  recommended: boolean
  hook: string
  price: string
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
  /** Bénéfice court, orienté résultat */
  benefit: string
  price: string
  kind: 'digital' | 'print'
}

export type SectorData = {
  cmIntro: string
  rcIntro: string
  cm: Pack[]
  rc: Pack[]
  combos: Combo[]
  modules: Module[]
}

export type SectorKey = 'local' | 'realestate'

export const sectors: { key: SectorKey; label: string }[] = [
  { key: 'local', label: 'Coffee shops · Salons de beauté · Boutiques de mode' },
  { key: 'realestate', label: 'Mandataires immobiliers' },
]

/** Mention légale et conditions affichées sous les offres */
export const pricingNote = 'Tarifs TTC · Engagement 3 mois, puis sans engagement'

export const data: Record<SectorKey, SectorData> = {
  local: {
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
        tag: 'CSM · Pack 1',
        name: 'Essentiel',
        recommended: false,
        hook: 'Je garde le lien avec mes clients.',
        price: '290€',
        items: [
          'Outil simple pour suivre vos clients',
          'Email de remerciement après chaque visite ou achat',
          'Invitation à laisser un avis Google',
        ],
        result: "Vos clients repartent satisfaits et n'oublient pas de revenir.",
      },
      {
        tag: 'CSM · Pack 2',
        name: 'Fidélisation',
        recommended: true,
        hook: 'Mes clients reviennent et en parlent autour d’eux.',
        price: '490€',
        inherits: 'Tout le pack Essentiel, et en plus :',
        items: ['Programme de fidélité sur mesure', 'Relance des clients perdus de vue'],
        exclusive: ['Suivi et réponse à tous vos avis en ligne'],
        result: 'Une clientèle fidèle, régulière, et qui vous recommande.',
      },
      {
        tag: 'CSM · Pack 3',
        name: 'Recommandation',
        recommended: false,
        hook: 'Mes clients deviennent ma meilleure publicité.',
        price: '650€',
        inherits: 'Tout le pack Fidélisation, et en plus :',
        items: ['Relances automatiques des clients perdus de vue'],
        exclusive: [
          'Système de parrainage : vos clients en amènent d’autres',
          'Bilan mensuel de votre relation client',
        ],
        result: 'Un flux régulier de nouveaux clients, sans effort de votre part.',
      },
    ],
    combos: [
      {
        name: 'Pack Starter + Pack Essentiel',
        original: '680€',
        price: '580€',
        save: '−100€',
        featured: false,
      },
      {
        name: 'Pack Croissance + Pack Fidélisation',
        original: '1 080€',
        price: '920€',
        save: '−160€',
        featured: true,
        bonus: '1 campagne SMS offerte chaque mois',
      },
      {
        name: 'Pack Premium + Pack Recommandation',
        original: '1 500€',
        price: '1 270€',
        save: '−230€',
        featured: false,
      },
    ],
    modules: [
      {
        label: 'Campagne SMS',
        benefit: 'Remplissez vos creux et annoncez vos offres en quelques minutes.',
        price: '120€',
        kind: 'digital',
      },
      {
        label: 'Newsletter',
        benefit: 'Gardez le lien avec vos clients et donnez-leur envie de revenir.',
        price: 'à partir de 150€',
        kind: 'digital',
      },
      {
        label: 'Flyers & cartes de visite',
        benefit: 'Des supports à votre image, prêts à distribuer en boutique.',
        price: 'sur devis',
        kind: 'print',
      },
      {
        label: 'Goodies personnalisés',
        benefit: 'Marquez les esprits avec des objets qui font parler de vous.',
        price: 'sur devis',
        kind: 'print',
      },
    ],
  },
  realestate: {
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
        tag: 'CSM · Pack 1',
        name: 'Essentiel',
        recommended: false,
        hook: 'Je reste présent après chaque vente.',
        price: '390€',
        items: [
          'Email une semaine après la vente pour prendre des nouvelles',
          'Email un mois après avec les bonnes adresses du quartier',
          'Invitation à laisser un avis Google',
        ],
        result: 'Vos clients se souviennent de vous, longtemps après la vente.',
      },
      {
        tag: 'CSM · Pack 2',
        name: 'Fidélisation',
        recommended: true,
        hook: 'Je transforme chaque vente en relation durable.',
        price: '590€',
        inherits: 'Tout le pack Essentiel, et en plus :',
        items: [
          'Suivi de A à Z (acheteur, vendeur, prospect)',
          'Outil simple pour suivre vos contacts et ne jamais perdre le fil',
          'Messages de suivi personnalisés à chaque étape',
        ],
        exclusive: ['Emails de relance des prospects sans nouvelles'],
        result: 'Des clients qui reviennent vers vous pour leur prochain projet.',
      },
      {
        tag: 'CSM · Pack 3',
        name: 'Recommandation',
        recommended: false,
        hook: 'Je transforme chaque client en apporteur d’affaires.',
        price: '790€',
        inherits: 'Tout le pack Fidélisation, et en plus :',
        items: [
          'Emails réguliers pour rester dans la tête de vos anciens clients',
          'Relances automatiques des contacts perdus de vue',
        ],
        exclusive: [
          'Système de parrainage : chaque client devient apporteur d’affaires',
          'Bilan mensuel de votre relation client',
        ],
        result: 'Un réseau de clients qui vous recommandent naturellement.',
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
        name: 'Pack Croissance + Pack Fidélisation',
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
        benefit: 'Prévenez vos contacts dès qu’un bien correspond à leur recherche.',
        price: '120€',
        kind: 'digital',
      },
      {
        label: 'Newsletter',
        benefit: 'Restez présent auprès de vos prospects et anciens clients.',
        price: 'à partir de 150€',
        kind: 'digital',
      },
      {
        label: 'Flyers & cartes de visite',
        benefit: 'Des supports pro pour vos prospections et boîtages.',
        price: 'sur devis',
        kind: 'print',
      },
      {
        label: 'Goodies personnalisés',
        benefit: 'Des attentions qui marquent vos clients après une vente.',
        price: 'sur devis',
        kind: 'print',
      },
    ],
  },
}
