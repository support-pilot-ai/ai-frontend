import { FadeIn } from '@/components/landing/FadeIn'
import { site } from '@/lib/site-config'

export function ProjectsSection() {
  const s = site.projectsSection
  return (
    <section className="projects" id={s.id} aria-labelledby="projects-heading">
      <div className="section-inner">
        <FadeIn>
          <span className="section-tag">{s.tag}</span>
        </FadeIn>
        <FadeIn staggerIndex={1}>
          <h2 id="projects-heading">
            {s.titleLines[0]}
            <br />
            {s.titleLines[1]}
          </h2>
        </FadeIn>
        <FadeIn staggerIndex={2}>
          <p className="section-lead">{s.lead}</p>
        </FadeIn>
        <div className="projects-grid">
          {s.cards.map((card, i) => (
            <FadeIn key={card.title} staggerIndex={i}>
              <article className="project-card">
                <span className="project-tag">{card.tag}</span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                <div className="project-metric">
                  {card.metrics.map((m) => (
                    <span key={m} className="metric-pill">
                      {m}
                    </span>
                  ))}
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
