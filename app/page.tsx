import type { Metadata } from 'next'
import { HomeContent } from '@/components/home-content'

export const metadata: Metadata = {
  title: 'Flow Success Agency — Community Management & Relation Client · Montpellier & Lyon',
  description:
    "Marion Junique accompagne les commerces de proximité et les professionnels de l'immobilier à Montpellier et Lyon en community management et relation client.",
  alternates: {
    canonical: 'https://flow-success-agency.fr',
  },
}

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <HomeContent />
    </main>
  )
}
