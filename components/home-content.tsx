import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { MethodCycle } from '@/components/method-cycle'
import { HowItWorks } from '@/components/how-it-works'
import { CtaSection } from '@/components/cta-section'
import { SiteFooter } from '@/components/site-footer'

export function HomeContent() {
  return (
    <>
      <SiteNav />
      <Hero />
      <MethodCycle />
      <HowItWorks />
      <CtaSection />
      <SiteFooter />
    </>
  )
}
