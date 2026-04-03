import type { ReactNode } from 'react'

type Variant = 'automation' | 'ai' | 'analytics'

const icons: Record<Variant, ReactNode> = {
  automation: (
    <>
      <rect x="8" y="8" width="32" height="32" rx="4" />
      <path d="M16 24h16M16 17h10M16 31h8" />
    </>
  ),
  ai: (
    <>
      <circle cx="24" cy="24" r="14" />
      <path d="M24 10v4M24 34v4M10 24h4M34 24h4" />
      <circle cx="24" cy="24" r="5" />
    </>
  ),
  analytics: (
    <>
      <path d="M8 36l10-12 8 6 8-14 6 8" />
      <rect x="8" y="8" width="32" height="28" rx="2" />
    </>
  ),
}

export function ServiceIcon({ variant }: { variant: Variant }) {
  return (
    <svg
      className="service-icon"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden
    >
      {icons[variant]}
    </svg>
  )
}
