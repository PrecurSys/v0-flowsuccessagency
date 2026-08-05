import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { CookieBanner } from '@/components/cookie-banner'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://flow-success-agency.fr'),
  title: {
    default: 'Flow Success Agency — Community Management & Relation Client · Montpellier & Lyon',
    template: '%s — Flow Success Agency',
  },
  description:
    'Marion Junique accompagne les commerces de proximité et les professionnels de l\'immobilier à Montpellier et Lyon en community management et relation client.',
  keywords: [
    'community management Montpellier',
    'community manager Montpellier',
    'relation client Montpellier',
    'community management Lyon',
    'réseaux sociaux commerce Montpellier',
    'Flow Success Agency',
    'Marion Junique',
    'community manager indépendant',
    'gestion réseaux sociaux',
  ],
  authors: [{ name: 'Marion Junique', url: 'https://flow-success-agency.fr' }],
  creator: 'Marion Junique',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://flow-success-agency.fr',
    siteName: 'Flow Success Agency',
    title: 'Flow Success Agency — Community Management & Relation Client',
    description:
      'Marion Junique accompagne les commerces de proximité et les professionnels de l\'immobilier à Montpellier et Lyon.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Flow Success Agency — Community Management & Relation Client',
    description:
      'Marion Junique accompagne les commerces de proximité et les professionnels de l\'immobilier à Montpellier et Lyon.',
  },
  alternates: {
    canonical: 'https://flow-success-agency.fr',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`bg-background ${playfair.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <CookieBanner />
        {process.env.NODE_ENV === 'production' && <Analytics />}
        <SpeedInsights />
      </body>
    </html>
  )
}
