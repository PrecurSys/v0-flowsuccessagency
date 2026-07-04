import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { MethodCycle } from '@/components/method-cycle'
import { HowItWorks } from '@/components/how-it-works'
import { AboutTeaser } from '@/components/about-teaser'
import { WhyFSA } from '@/components/why-fsa'
import { Testimonials } from '@/components/testimonials'
import { CtaSection } from '@/components/cta-section'
import { SiteFooter } from '@/components/site-footer'

export function HomeContent() {
  return (
    <>
      <SiteNav />
      <Hero />
      <MethodCycle />
      <AboutTeaser />
      <HowItWorks />
      <WhyFSA />
      <Testimonials />
      <CtaSection />
      <SiteFooter />
    </>
  )
}
