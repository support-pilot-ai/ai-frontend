'use client'

import { useEffect, useRef, type ReactNode } from 'react'

type FadeInProps = {
  children: ReactNode
  className?: string
  /** Redoslijed za blagi stagger unutar iste sekcije */
  staggerIndex?: number
}

export function FadeIn({ children, className = '', staggerIndex = 0 }: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            window.setTimeout(() => {
              entry.target.classList.add('visible')
            }, staggerIndex * 80)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -5% 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [staggerIndex])

  return (
    <div ref={ref} className={`fade-in ${className}`.trim()}>
      {children}
    </div>
  )
}
