import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { SocialProof } from '@/components/social-proof'
import { MethodCycle } from '@/components/method-cycle'
import { AboutTeaser } from '@/components/about-teaser'
import { HowItWorks } from '@/components/how-it-works'
import { WhyFSA } from '@/components/why-fsa'
import { ProofSection } from '@/components/proof-section'
import { Testimonials } from '@/components/testimonials'
import { CtaSection } from '@/components/cta-section'
import { SiteFooter } from '@/components/site-footer'

export function HomeContent() {
  return (
    <>
      <SiteNav />
      <Hero />
      <SocialProof />
      <MethodCycle />
      <AboutTeaser />
      <HowItWorks />
      <WhyFSA />
      <ProofSection />
      <Testimonials />
      <CtaSection />
      <SiteFooter />
    </>
  )
}
