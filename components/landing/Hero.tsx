import Link from 'next/link'
import { FadeIn } from '@/components/landing/FadeIn'
import { site } from '@/lib/site-config'

function ArrowIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Hero() {
  const h = site.hero
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-grid" aria-hidden />
      <div className="hero-content">
        <FadeIn staggerIndex={0}>
          <div className="hero-label">{h.label}</div>
        </FadeIn>
        <FadeIn staggerIndex={1}>
          <h1 id="hero-heading">
            {h.titleLine1}
            <br />
            {h.titleLine2Before}
            <span className="accent-word">{h.titleAccent}</span>
          </h1>
        </FadeIn>
        <FadeIn staggerIndex={2}>
          <p className="hero-sub">{h.sub}</p>
        </FadeIn>
        <FadeIn staggerIndex={3}>
          <div className="hero-actions">
            <Link href={h.primaryCta.href} className="btn-primary">
              {h.primaryCta.label}
              <ArrowIcon />
            </Link>
            <Link href={h.secondaryCta.href} className="btn-ghost">
              {h.secondaryCta.label}
              <ArrowIcon size={14} />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
