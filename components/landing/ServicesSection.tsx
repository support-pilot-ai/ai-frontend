import { FadeIn } from '@/components/landing/FadeIn'
import { ServiceIcon } from '@/components/landing/ServiceIcon'
import { site } from '@/lib/site-config'

export function ServicesSection() {
  const s = site.servicesSection
  return (
    <section className="services" id={s.id} aria-labelledby="services-heading">
      <div className="section-inner">
        <FadeIn>
          <span className="section-tag">{s.tag}</span>
        </FadeIn>
        <FadeIn staggerIndex={1}>
          <h2 id="services-heading">{s.title}</h2>
        </FadeIn>
        <FadeIn staggerIndex={2}>
          <p className="section-lead">{s.lead}</p>
        </FadeIn>
        <div className="services-grid">
          {s.items.map((item, i) => (
            <FadeIn key={item.num} staggerIndex={i}>
              <div className="service-item">
                <div className="service-num">{item.num}</div>
                <ServiceIcon variant={item.icon} />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
