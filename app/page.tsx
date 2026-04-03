import { CtaSection } from '@/components/landing/CtaSection'
import { Hero } from '@/components/landing/Hero'
import { LocationsBar } from '@/components/landing/LocationsBar'
import { ProcessSection } from '@/components/landing/ProcessSection'
import { ProjectsSection } from '@/components/landing/ProjectsSection'
import { ServicesSection } from '@/components/landing/ServicesSection'
import { SiteFooter } from '@/components/landing/SiteFooter'
import { SiteNav } from '@/components/landing/SiteNav'
import { TeamSection } from '@/components/landing/TeamSection'

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <LocationsBar />
        <ServicesSection />
        <ProcessSection />
        <ProjectsSection />
        <TeamSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  )
}
