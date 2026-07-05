export type Tier = {
  name: string
  hook: string
  description: string
  price: number
  recommended: boolean
  items: string[]
  cta: string
}

export type QuizQuestion = {
  question: string
  yes: string
  no: string
}

export const quizQuestions: QuizQuestion[] = [
  {
    question: 'Publiez-vous au moins 2 fois par semaine sur vos reseaux ?',
    yes: 'Bien joue, la regularite est la cle.',
    no: 'Vos concurrents, eux, publient.',
  },
  {
    question: 'Repondez-vous a chaque avis Google ?',
    yes: 'Votre reputation est entre de bonnes mains.',
    no: 'Les prospects lisent les avis — et les reponses.',
  },
  {
    question: "Relancez-vous les clients qui n'ont pas donne de nouvelles ?",
    yes: 'La fidelisation, vous connaissez.',
    no: 'Un client oublie revient rarement tout seul.',
  },
]

export const quizResults: Record<number, { label: string; tier: string; text: string }> = {
  0: { label: 'Decollage', tier: 'Decollage', text: 'Vous partez de zero — on pose les bases ensemble.' },
  1: { label: 'Decollage', tier: 'Decollage', text: "C'est un debut, mais il y a du chemin. On structure ca." },
  2: { label: 'Croissance', tier: 'Croissance', text: 'Vous etes pret pour passer a la vitesse superieure.' },
  3: { label: 'Serenite', tier: 'Serenite', text: 'Vous faites deja le job ! Serenite vous libere du temps.' },
}

export const tiers: Tier[] = [
  {
    name: 'Decollage',
    hook: 'Je pose les bases de ma presence en ligne',
    description:
      "Vous n'avez pas de presence structuree ou vous faites tout seul entre deux clients. On met en place les fondations pour que votre activite soit visible la ou vos clients vous cherchent.",
    price: 490,
    recommended: false,
    items: [
      '8 publications par mois + 12 stories',
      '1 seance photo et video + 1 reel',
      'Reponse a vos commentaires et messages',
      "Demande d'avis Google a vos clients",
      '1 point mensuel pour faire le bilan',
    ],
    cta: 'En parler',
  },
  {
    name: 'Croissance',
    hook: "J'attire des clients et je les fidelise",
    description:
      "Vous voulez plus de visibilite ET garder vos clients. C'est la seule offre qui combine communication et relation client. Vous attirez, vous fidelisez, vous grandissez.",
    price: 890,
    recommended: true,
    items: [
      'Tout ce qui est dans Decollage, en plus :',
      '12 publications par mois + 20 stories + 2 reels',
      '2 seances photo et video',
      'Gestion complete de vos avis Google (demande + reponse)',
      'Suivi de vos clients : messages personnalises, relances',
      'Relance des prospects qui n\'ont pas donne suite',
      '2 points mensuels',
    ],
    cta: 'Choisir Croissance',
  },
  {
    name: 'Serenite',
    hook: 'Je delegue tout et je me concentre sur mon metier',
    description:
      "Vous ne voulez plus penser a votre communication. On prend tout en charge — des publications a la publicite en passant par la fidelisation de vos clients.",
    price: 1270,
    recommended: false,
    items: [
      'Tout ce qui est dans Croissance, en plus :',
      '16 publications par mois + stories quotidiennes + 4 reels',
      '4 seances photo et video',
      'Publicite Instagram et Facebook geree pour vous',
      'Audit complet de votre parcours client',
      'Programme de fidelisation (emails, relances, anniversaires)',
      'Bilan mensuel strategique',
    ],
    cta: 'En parler',
  },
]

export const offersFaq = [
  {
    q: 'Est-ce que ca marche pour mon secteur ?',
    a: "Oui. On accompagne des agents immobiliers, des restaurateurs, des coiffeurs, des coachs sportifs et des commercants. La methode s'adapte a votre metier — ce qui change, c'est le contenu, pas l'approche.",
  },
  {
    q: 'Combien de temps avant de voir des resultats ?',
    a: "Les premiers effets sont visibles en 4 a 6 semaines : plus de regularite, plus d'interactions, des avis qui arrivent. Les resultats solides — plus de clients, plus de fidelisation — se construisent sur 3 mois.",
  },
  {
    q: "Et si je veux changer d'offre en cours de route ?",
    a: "Vous pouvez evoluer a tout moment. Si votre activite grandit et que vous avez besoin de plus, on adapte. Si vous voulez ralentir, on ajuste aussi.",
  },
  {
    q: "Quelle est la difference avec un freelance a 300€ ?",
    a: "Un freelance CM fait des posts. On fait des posts ET de la relation client : gestion de vos avis Google, suivi de vos clients, relances, fidelisation. C'est la relation client qui vous amene des clients recurrents — pas juste les publications.",
  },
  {
    q: "Qu'est-ce qui se passe si j'arrete ?",
    a: "Tout le contenu cree reste a vous. On vous transmet les acces, les visuels et les statistiques. Pas de piege, pas de clause cachee.",
  },
]

export const costOfInaction = [
  {
    without: 'Vous publiez quand vous avez le temps. Vos concurrents publient tous les jours.',
    with: 'Une presence reguliere qui montre que vous etes la, actif et professionnel.',
  },
  {
    without: 'Les avis negatifs restent sans reponse. Les prospects les voient en premier.',
    with: 'Chaque avis recoit une reponse. Votre reputation se construit jour apres jour.',
  },
  {
    without: "Un client satisfait ne revient pas forcement. Il oublie, il va voir ailleurs.",
    with: 'Vos clients sont suivis, relances au bon moment, fidelises. Ils reviennent — et recommandent.',
  },
  {
    without: 'Vous passez vos soirees a "faire un post" au lieu de vous reposer.',
    with: "Vos soirees sont libres. On s'occupe de tout.",
  },
]
