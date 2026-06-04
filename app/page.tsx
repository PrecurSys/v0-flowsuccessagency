import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { MethodCycle } from '@/components/method-cycle'
import { OffersSection } from '@/components/offers-section'
import { MockupRequest } from '@/components/mockup-request'
import { CtaSection } from '@/components/cta-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteNav />
      <Hero />
      <div className="h-px bg-line" />
      <MethodCycle />
      <div className="h-px bg-line" />
      <OffersSection />
      <MockupRequest />
      <CtaSection />
      <SiteFooter />
    </main>
  )
}
