import { FadeIn } from '@/components/landing/FadeIn'
import { ProcessNoteIcon } from '@/components/landing/ProcessNoteIcon'
import { site } from '@/lib/site-config'

export function ProcessSection() {
  const s = site.processSection
  return (
    <section className="process" id={s.id} aria-labelledby="process-heading">
      <div className="section-inner">
        <FadeIn>
          <span className="section-tag">{s.tag}</span>
        </FadeIn>
        <FadeIn staggerIndex={1}>
          <h2 id="process-heading">{s.title}</h2>
        </FadeIn>
        <FadeIn staggerIndex={2}>
          <p className="section-lead">{s.lead}</p>
        </FadeIn>
        <div className="process-steps">
          {s.steps.map((step, i) => (
            <FadeIn key={step.num} staggerIndex={i}>
              <div className="step">
                <div className="step-num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <span className="step-note">
                  <ProcessNoteIcon type={step.noteIcon} />
                  {step.note}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
