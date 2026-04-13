'use client'

import { useState } from 'react'
import { site } from '@/lib/site-config'
import { FadeIn } from './FadeIn'

export function FaqSection() {
  const { faqSection } = site
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="faq-section" id={faqSection.id} aria-labelledby="faq-heading">
      <div className="section-inner">
        <FadeIn>
          <span className="section-tag">{faqSection.tag}</span>
          <h2 id="faq-heading">{faqSection.title}</h2>
        </FadeIn>
        <FadeIn staggerIndex={1}>
          <dl className="faq-list">
            {faqSection.items.map((item, i) => (
              <div key={i} className={`faq-item${open === i ? ' faq-item--open' : ''}`}>
                <dt>
                  <button
                    className="faq-question"
                    aria-expanded={open === i}
                    aria-controls={`faq-answer-${i}`}
                    onClick={() => setOpen(open === i ? null : i)}
                  >
                    {item.q}
                    <span className="faq-icon" aria-hidden="true">
                      {open === i ? '−' : '+'}
                    </span>
                  </button>
                </dt>
                <dd id={`faq-answer-${i}`} className="faq-answer" hidden={open !== i}>
                  {item.a}
                </dd>
              </div>
            ))}
          </dl>
        </FadeIn>
      </div>
    </section>
  )
}
