import { FadeIn } from '@/components/landing/FadeIn'
import { ContactForm } from '@/components/landing/ContactForm'
import { site } from '@/lib/site-config'

export function CtaSection() {
  const c = site.ctaSection
  return (
    <section className="cta-section" id={c.id} aria-labelledby="cta-heading">
      <div className="cta-inner">
        <div className="cta-text">
          <FadeIn>
            <span className="section-tag">{c.tag}</span>
            <h2 id="cta-heading">{c.title}</h2>
            <p>{c.body}</p>
          </FadeIn>
        </div>
        <FadeIn staggerIndex={1}>
          <ContactForm />
        </FadeIn>
      </div>
    </section>
  )
}
