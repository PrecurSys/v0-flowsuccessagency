export type Pack = {
  tag: string
  name: string
  recommended: boolean
  hook: string
  price: string
  items: string[]
  result: string
}

export type Combo = {
  name: string
  original: string
  price: string
  save: string
  featured: boolean
}

export type Module = {
  label: string
  price: string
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
        hook: "Votre activité mérite une vraie présence en ligne. On la construit ensemble.",
        price: '390€',
        items: [
          'Analyse de votre situation de départ',
          'Définition de votre ligne de communication',
          '8 publications par mois',
          '16 stories par mois',
          '1 séance photo et vidéo sur place',
          'Création de votre identité visuelle',
          'Réponse aux commentaires de votre communauté',
        ],
        result: 'Une page Instagram et Facebook qui donne envie et qui vous ressemble.',
      },
      {
        tag: 'CM · Pack 2',
        name: 'Croissance',
        recommended: true,
        hook: 'Des contenus réguliers qui attirent de nouveaux clients chaque semaine.',
        price: '590€',
        items: [
          'Analyse et stratégie de communication sur mesure',
          '12 publications par mois',
          '20 stories par mois',
          '2 séances photo et vidéo sur place',
          'Identité visuelle soignée',
          'Réponse aux commentaires et gestion de vos avis en ligne',
        ],
        result: 'Plus de visibilité, plus de trafic, plus de clients qui poussent votre porte.',
      },
      {
        tag: 'CM · Pack 3',
        name: 'Premium',
        recommended: false,
        hook: "Devenez le premier nom qui vient à l'esprit dans votre quartier.",
        price: '890€',
        items: [
          'Tout ce qui est inclus dans le Pack Starter et le Pack Croissance',
          '16 publications par mois',
          'Stories publiées tous les jours',
          '4 séances photo et vidéo sur place',
          'Bilan mensuel de vos résultats',
        ],
        result: 'Vous devenez la référence incontournable de votre quartier.',
      },
    ],
    rc: [
      {
        tag: 'CSM · Pack 1',
        name: 'Essentiel',
        recommended: false,
        hook: "Un client content, ça se garde. On vous aide à garder le lien.",
        price: '290€',
        items: [
          'Analyse de votre relation client actuelle',
          'Outil simple pour suivre vos clients',
          'Email de remerciement après chaque visite ou achat',
          'Invitation à laisser un avis sur Google',
        ],
        result: "Vos clients repartent satisfaits et n'oublient pas de revenir.",
      },
      {
        tag: 'CSM · Pack 2',
        name: 'Fidélisation',
        recommended: true,
        hook: 'Vos clients reviennent. Et ils en parlent autour d\'eux.',
        price: '490€',
        items: [
          'Parcours client complet de la première visite à la fidélité',
          'Programme de fidélité sur mesure',
          'Messages pour les clients perdus de vue',
          'Suivi et réponse à vos avis en ligne',
        ],
        result: 'Une clientèle fidèle, régulière, et qui vous recommande.',
      },
      {
        tag: 'CSM · Pack 3',
        name: 'Recommandation',
        recommended: false,
        hook: 'Vos clients satisfaits deviennent votre meilleure publicité.',
        price: '690€',
        items: [
          'Tout ce qui est inclus dans le Pack Essentiel et le Pack Fidélisation',
          'Relances automatiques pour les clients perdus de vue',
          'Bilan mensuel de votre relation client',
        ],
        result: 'Un flux régulier de nouveaux clients, sans effort de votre part.',
      },
    ],
    combos: [
      { name: 'Pack Starter + Pack Essentiel', original: '680€', price: '610€', save: '−70€', featured: false },
      { name: 'Pack Croissance + Pack Fidélisation', original: '1 080€', price: '970€', save: '−110€', featured: true },
      { name: 'Pack Premium + Pack Recommandation', original: '1 580€', price: '1 420€', save: '−160€', featured: false },
    ],
    modules: [
      { label: 'Campagne SMS (ponctuelle & saisonnière)', price: '120€' },
      { label: 'Newsletter (ponctuelle & saisonnière)', price: 'à partir de 150€' },
      { label: 'Flyers / Cartes de visite', price: 'sur devis' },
      { label: 'Goodies personnalisés', price: 'sur devis' },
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
        hook: "Avant même de vous rencontrer, vos futurs clients vous cherchent en ligne. Donnons-leur une belle image.",
        price: '490€',
        items: [
          'Analyse de votre situation de départ',
          'Stratégie de communication adaptée à votre métier',
          '8 publications par mois',
          '16 stories par mois',
          '1 séance photo et vidéo sur place',
          'Mise en valeur de votre image de professionnel',
          'Réponse aux commentaires de votre communauté',
        ],
        result: 'Une présence en ligne soignée qui inspire confiance à vos futurs clients.',
      },
      {
        tag: 'CM · Pack 2',
        name: 'Croissance',
        recommended: true,
        hook: 'Des contenus réguliers qui attirent acquéreurs et vendeurs à votre place.',
        price: '690€',
        items: [
          'Analyse et stratégie de communication sur mesure',
          '12 publications par mois',
          '20 stories par mois',
          '2 séances photo et vidéo sur place',
          'Réponse aux commentaires et gestion de vos avis en ligne',
        ],
        result: 'Plus de contacts, plus de visites, plus de mandats.',
      },
      {
        tag: 'CM · Pack 3',
        name: 'Premium',
        recommended: false,
        hook: 'Soyez la première référence immobilière de votre secteur.',
        price: '900€',
        items: [
          'Tout ce qui est inclus dans le Pack Starter et le Pack Croissance',
          '16 publications par mois',
          'Stories publiées tous les jours',
          '4 séances photo et vidéo sur place',
          'Bilan mensuel de vos résultats',
        ],
        result: 'Vous devenez le premier mandataire auquel on pense dans votre secteur.',
      },
    ],
    rc: [
      {
        tag: 'CSM · Pack 1',
        name: 'Essentiel',
        recommended: false,
        hook: "Restez présent après chaque vente. Vos clients s'en souviendront.",
        price: '390€',
        items: [
          'Analyse de votre relation client actuelle',
          'Email envoyé une semaine après la vente pour prendre des nouvelles',
          'Email envoyé un mois après avec les bonnes adresses du quartier',
          'Invitation à laisser un avis Google',
        ],
        result: 'Vos clients se souviennent de vous, longtemps après la vente.',
      },
      {
        tag: 'CSM · Pack 2',
        name: 'Fidélisation',
        recommended: true,
        hook: 'Transformez chaque vente en relation longue durée.',
        price: '590€',
        items: [
          'Suivi client de A à Z (acheteur, vendeur, prospect)',
          'Outil simple pour suivre vos contacts et ne jamais perdre le fil',
          "Emails de relance pour les prospects qui n'ont plus donné de nouvelles",
          'Messages de suivi personnalisés à chaque étape',
        ],
        result: 'Des clients qui reviennent vers vous pour leur prochain projet.',
      },
      {
        tag: 'CSM · Pack 3',
        name: 'Recommandation',
        recommended: false,
        hook: 'Transformez chaque client en apporteur d\'affaires.',
        price: '890€',
        items: [
          'Tout ce qui est inclus dans le Pack Essentiel et le Pack Fidélisation',
          'Emails réguliers pour rester présent dans la tête de vos anciens clients',
          'Relances automatiques pour les contacts perdus de vue',
          'Bilan mensuel de votre relation client',
        ],
        result: 'Un réseau de clients qui vous recommandent naturellement.',
      },
    ],
    combos: [
      { name: 'Pack Starter + Pack Essentiel', original: '880€', price: '790€', save: '−90€', featured: false },
      { name: 'Pack Croissance + Pack Fidélisation', original: '1 280€', price: '1 150€', save: '−130€', featured: true },
      { name: 'Pack Premium + Pack Recommandation', original: '1 790€', price: '1 610€', save: '−180€', featured: false },
    ],
    modules: [
      { label: 'Campagne SMS (ponctuelle & saisonnière)', price: '120€' },
      { label: 'Newsletter (ponctuelle & saisonnière)', price: 'à partir de 150€' },
      { label: 'Flyers / Cartes de visite', price: 'sur devis' },
      { label: 'Goodies personnalisés', price: 'sur devis' },
    ],
  },
}
